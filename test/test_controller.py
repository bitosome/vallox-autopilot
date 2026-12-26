"""Behavioral tests against Home Assistant's actual state/service/storage APIs."""

import tempfile
import time
import unittest
from copy import deepcopy
from types import SimpleNamespace
from unittest.mock import AsyncMock, patch
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from custom_components.vallox_autopilot.controller import Controller
from custom_components.vallox_autopilot.engine import (
    demand,
    ramp,
    sauna_limit,
    validate,
)

BINDINGS = dict(
    fan_entity="fan.test",
    home_humidity_entities=["sensor.home"],
    shower_humidity_entity="sensor.shower",
    co2_entity="sensor.co2",
    outdoor_entity="sensor.outdoor",
    home_entity="input_boolean.home",
    sauna_entity="binary_sensor.sauna",
    cell_entity="sensor.cell",
    actual_speed_entity="sensor.actual",
)


class Engine(unittest.TestCase):
    def test_separate_humidity_and_sauna(self):
        self.assertEqual(demand({}, 45, 75, 600, True, False, 5).target, 80)
        self.assertEqual(demand({}, 70, 90, 600, True, True, 5).target, 30)
        self.assertEqual(demand({}, 70, 90, 1400, True, True, 5).target, 80)
        self.assertEqual(demand({}, 70, 90, 600, True, None, 5).target, 30)

    def test_sauna_limit_caps_automatic_demand_only(self):
        capped = demand({}, 45, 45, 1300, True, True, 5, limit=40)
        self.assertEqual((capped.target, capped.reason), (40, "Sauna limit"))
        below = demand({}, 45, 45, 600, True, True, 5, limit=40)
        self.assertEqual((below.target, below.reason), (30, "Home"))
        boost = demand({}, 45, 45, 1300, True, True, 5, boost=True, limit=40)
        self.assertEqual((boost.target, boost.reason), (80, "Manual boost"))

    def test_sauna_limit_applies_only_while_sauna_is_known_active(self):
        self.assertEqual(sauna_limit({}, True, 900), (40, False))
        self.assertEqual(sauna_limit({}, False, 900, True), (None, False))
        self.assertEqual(sauna_limit({}, None, 900, True), (None, False))

    def test_sauna_limit_lifts_for_high_co2_with_hysteresis(self):
        self.assertEqual(sauna_limit({}, True, 1199), (40, False))
        self.assertEqual(sauna_limit({}, True, 1200), (None, True))
        self.assertEqual(sauna_limit({}, True, 1100, True), (None, True))
        self.assertEqual(sauna_limit({}, True, 1099, True), (40, False))
        # A lost CO₂ reading keeps the last decision.
        self.assertEqual(sauna_limit({}, True, None, True), (None, True))
        self.assertEqual(sauna_limit({}, True, None), (40, False))

    def test_sauna_limit_keeps_fallback_baseline(self):
        low = {"sauna_speed": 15}
        self.assertEqual(sauna_limit(low, True, 900), (15, False))
        self.assertEqual(sauna_limit(low, True, None, degraded=True), (30, False))

    def test_gradual_and_away(self):
        self.assertEqual(demand({}, 61, 61, 600, True, False, 5).target, 55)
        self.assertEqual(demand({}, 45, 45, 600, False, False, 5).target, 10)
        self.assertEqual(demand({}, 45, 45, 1200, False, False, 5).target, 45)

    def test_shower_excess(self):
        self.assertGreater(demand({}, 35, 55, 600, True, False, 5).target, 30)

    def test_winter(self):
        self.assertEqual(demand({}, 56, 50, 600, True, False, 5).target, 30)
        self.assertEqual(demand({}, 56, 50, 600, True, False, -10).target, 55)

    def test_fallback_manual_and_rag(self):
        self.assertEqual(
            demand({}, None, None, None, False, None, None, False, True).target, 30
        )
        self.assertEqual(demand({}, 20, 20, 600, False, True, 5, True).target, 80)
        self.assertEqual(demand({}, 10, None, 1500, True, False, 5).home_rag, "red")
        self.assertEqual(
            demand({}, 10, None, 1500, True, False, 5).shower_rag, "unknown"
        )

    def test_invalid_settings(self):
        for bad in (
            {"away_speed": 50},
            {"home_start": 70},
            {"co2_start": 1400},
            {"boost_speed": 101},
            {"home_speed": float("nan")},
            {"home_speed": True},
        ):
            with self.subTest(bad=bad), self.assertRaises(ValueError):
                validate(bad)

    def test_bounded_ramp(self):
        self.assertEqual(ramp(30, 80, 5, 2, 3600), 35)
        self.assertEqual(ramp(80, 30, 5, 2, 60), 78)
        self.assertEqual(ramp(30, 80, 5, 2, 30), 32.5)


class Runtime(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.hass = HomeAssistant(self.tmp.name)
        from homeassistant.helpers import device_registry as dr, entity_registry as er

        dr.async_setup(self.hass)
        await dr.async_load(self.hass, load_empty=True)
        await er.async_load(self.hass, load_empty=True)
        self.entry = SimpleNamespace(
            entry_id="test", data=BINDINGS.copy(), options={}, title="Ventilation"
        )
        self.m = Controller(self.hass, self.entry)
        self.commands = []

        def sensor(id, v, unit=None):
            self.hass.states.async_set(
                id, str(v), {"unit_of_measurement": unit} if unit else {}
            )

        sensor("sensor.home", 45, "%")
        sensor("sensor.shower", 45, "%")
        sensor("sensor.co2", 600, "ppm")
        sensor("sensor.outdoor", 5, "°C")
        sensor("sensor.cell", "Heat Recovery")
        sensor("sensor.actual", 60, "%")
        sensor("input_boolean.home", "on")
        sensor("binary_sensor.sauna", "off")
        er.async_get(self.hass).async_get_or_create("fan", "vallox", "test", suggested_object_id="test")
        self.fan(30)

        async def call(service):
            self.commands.append(dict(service.data))
            self.fan(service.data["percentage"])

        self.hass.services.async_register("fan", "set_percentage", call)

    async def asyncTearDown(self):
        await self.m.close()
        await self.hass.async_stop()
        self.tmp.cleanup()

    def fan(self, speed, profile="Home", state="on", modes=None):
        self.hass.states.async_set(
            "fan.test",
            state,
            {
                "percentage": speed,
                "preset_mode": profile,
                "preset_modes": modes or ["Home", "Away", "Boost", "Fireplace"],
            },
        )

    async def test_off_no_commands(self):
        self.hass.states.async_set("sensor.shower", "95", {"unit_of_measurement": "%"})
        await self.m.tick()
        self.assertEqual(self.commands, [])

    async def test_old_speed_is_not_presented_as_live_room_telemetry(self):
        with patch('custom_components.vallox_autopilot.controller.time.time', return_value=time.time() + 151):
            await self.m.tick()
        self.assertTrue(self.m.details['actual_speed_stale'])
        self.assertIsNone(self.m.details['actual_speed'])
        self.assertEqual(self.m.details['requested_speed'], 30)
        self.assertEqual(self.commands, [])

    async def test_command_starts_telemetry_refresh_without_optimistic_actual_speed(self):
        await self.m.boost()
        self.assertTrue(self.m.speed_readback.active)
        await self.m.tick()
        self.assertEqual(self.m.details['actual_speed'], 60)
        self.assertEqual(self.m.details['requested_speed'], 80)
        self.assertTrue(self.m.details['speed_refresh_pending'])

    async def test_real_storage_failure_cannot_acknowledge_boost_or_dispatch(self):
        from homeassistant.util.file import WriteError
        await self.m.persist()
        before = self.m.store.path.read_bytes()
        with patch('custom_components.vallox_autopilot.storage.save_json', side_effect=WriteError('Disk full')):
            with self.assertRaises(WriteError):
                await self.m.boost()
        self.assertEqual(self.m.saved['boost_until'], 0)
        self.assertIsNone(self.m.saved['last_command'])
        self.assertEqual(self.commands, [])
        self.assertEqual(self.m.store.path.read_bytes(), before)

    async def test_gradual_increase(self):
        self.hass.states.async_set("sensor.co2", "1400", {"unit_of_measurement": "ppm"})
        await self.m.enabled(True)
        self.assertEqual(self.commands[-1]["percentage"], 35)
        await self.m.tick()
        self.assertEqual(len(self.commands), 1)

    def sauna(self, co2, speed):
        self.hass.states.async_set("binary_sensor.sauna", "on")
        self.hass.states.async_set(
            "sensor.co2", str(co2), {"unit_of_measurement": "ppm"}
        )
        self.fan(speed)
        self.m.saved.update(enabled=True, last_command=speed)

    async def test_sauna_limit_lowers_fan_without_release_delay(self):
        self.sauna(1150, 54)
        await self.m.tick()
        self.assertEqual([c["percentage"] for c in self.commands], [40])
        self.assertEqual(self.m.state, "Sauna limit")
        self.assertEqual(self.m.details["sauna_speed_limit"], 40)
        self.assertEqual(self.m.details["desired_speed"], 40)
        await self.m.tick()
        self.assertEqual(len(self.commands), 1)
        self.assertEqual(self.m.saved["hold_until"], 0)

    async def test_sauna_limit_then_normal_release_below_it(self):
        self.sauna(600, 54)
        await self.m.tick()
        self.assertEqual(self.commands[-1]["percentage"], 40)
        self.m.last_write -= 91
        await self.m.tick()
        await self.m.tick()
        self.assertEqual(len(self.commands), 1)
        self.assertIn("Holding airflow", self.m.details["notice"])

    async def test_high_co2_lifts_sauna_limit(self):
        self.sauna(1300, 40)
        await self.m.tick()
        self.assertTrue(self.m.details["sauna_limit_lifted"])
        self.assertIsNone(self.m.details["sauna_speed_limit"])
        self.assertEqual(self.m.state, "CO₂")
        self.assertEqual(self.commands[-1]["percentage"], 45)

    async def test_manual_boost_and_hold_override_sauna_limit(self):
        self.sauna(900, 30)
        await self.m.boost()
        self.assertEqual(self.commands[-1]["percentage"], 80)
        await self.m.boost(cancel=True)
        self.assertEqual(self.commands[-1]["percentage"], 30)
        await self.m.tick()  # Acknowledge the command before the outside change.
        self.fan(60)
        await self.m.tick()
        self.assertEqual(self.m.state, "Manual hold")
        self.assertEqual(len(self.commands), 2)

    async def test_sauna_limit_does_not_command_when_off_or_protected(self):
        self.sauna(900, 54)
        self.m.saved["enabled"] = False
        await self.m.tick()
        self.m.saved["enabled"] = True
        self.hass.states.async_set("sensor.cell", "defrosting")
        await self.m.tick()
        self.assertEqual(self.commands, [])

    async def test_native_actual_not_override(self):
        self.m.saved.update(enabled=True, last_command=30)
        await self.m.tick()
        self.assertEqual(self.m.saved["hold_until"], 0)

    async def test_external_override(self):
        self.m.saved.update(enabled=True, last_command=30)
        self.fan(45)
        await self.m.tick()
        self.assertEqual(self.m.state, "Manual hold")
        self.assertEqual(self.commands, [])

    async def test_native_profiles_and_defrost(self):
        self.m.saved["enabled"] = True
        for profile, cell in [
            ("Boost", "Heat Recovery"),
            ("Fireplace", "Heat Recovery"),
            ("Home", "Defrost"),
            ("Home", "unknown"),
        ]:
            self.fan(30, profile)
            self.hass.states.async_set("sensor.cell", cell)
            await self.m.tick()
            self.assertEqual(self.commands, [])

    async def test_translated_native_profiles_keep_control(self):
        # Home Assistant 2026.12 reports preset and cell translation keys.
        modes = ["home", "away", "boost", "fireplace", "extra", "auto"]
        self.hass.states.async_set("sensor.cell", "heat_recovery")
        self.hass.states.async_set("sensor.co2", "1400", {"unit_of_measurement": "ppm"})
        self.fan(30, "home", modes=modes)
        await self.m.enabled(True)
        self.assertEqual(self.m.state, "CO₂")
        self.assertNotIn("notice", self.m.details)
        self.assertEqual(self.commands[-1]["percentage"], 35)
        self.m.last_write -= 91
        self.fan(35, "away", modes=modes)
        await self.m.tick()
        self.assertNotEqual(self.m.state, "Native control")

    async def test_translated_special_profiles_and_defrost_yield(self):
        modes = ["home", "away", "boost", "fireplace", "extra", "auto"]
        self.m.saved["enabled"] = True
        for profile, cell in [
            ("boost", "heat_recovery"),
            ("fireplace", "heat_recovery"),
            ("extra", "heat_recovery"),
            ("auto", "heat_recovery"),
            ("home", "defrosting"),
            ("home", "unavailable"),
        ]:
            with self.subTest(profile=profile, cell=cell):
                self.fan(30, profile, modes=modes)
                self.hass.states.async_set("sensor.cell", cell)
                await self.m.tick()
                self.assertEqual(self.m.state, "Native control")
                self.assertEqual(self.commands, [])

    async def test_manual_boost_accepts_translated_profile(self):
        self.fan(30, "home", modes=["home", "away", "boost"])
        await self.m.boost()
        self.assertEqual(self.commands[-1]["percentage"], 80)

    async def test_bindings_accept_translated_preset_modes(self):
        from custom_components.vallox_autopilot.config_flow import validate_bindings

        bindings = {**BINDINGS, "sauna_entity": "binary_sensor.sauna"}
        self.fan(30, "home", modes=["home", "away", "boost"])
        validate_bindings(self.hass, bindings)
        self.fan(30, "fireplace", modes=["boost", "fireplace"])
        with self.assertRaises(ValueError):
            validate_bindings(self.hass, bindings)

    async def test_missing_sensor_fallback(self):
        self.hass.states.async_set("input_boolean.home", "off")
        self.hass.states.async_set("sensor.home", "unavailable")
        self.fan(10)
        await self.m.enabled(True)
        self.assertEqual(self.m.details["desired_speed"], 30)
        self.assertTrue(self.m.details["degraded"])

    async def test_bad_unit_and_staleness(self):
        self.hass.states.async_set("sensor.home", "45", {"unit_of_measurement": "ppm"})
        self.assertIsNone(self.m.value("sensor.home", 0, 100, "%"))
        with patch(
            "custom_components.vallox_autopilot.controller.time.time",
            return_value=time.time() + 3600,
        ):
            await self.m.enabled(True)
            self.assertEqual(self.commands, [])

    async def test_release_delay(self):
        self.fan(80)
        self.m.saved["enabled"] = True
        await self.m.tick()
        self.assertEqual(self.commands, [])
        self.m.lower_since = time.time() - 601
        await self.m.tick()
        self.assertEqual(self.commands[-1]["percentage"], 78)

    async def test_boost_restore_when_automation_off(self):
        await self.m.boost()
        self.assertEqual(self.commands[-1]["percentage"], 80)
        self.m.last_write = 0
        await self.m.boost(True)
        self.assertEqual(self.commands[-1]["percentage"], 30)

    async def test_stop_boost_auto_returns_immediately_to_live_demand(self):
        await self.m.enabled(True)
        await self.m.boost()
        self.assertEqual(self.commands[-1]["percentage"], 80)
        await self.m.boost(True)
        self.assertEqual(self.commands[-1]["percentage"], 30)
        self.assertFalse(self.m.saved["boost_cancel_pending"])
        self.assertIsNone(self.m.saved["boost_return"])
        # Pressing again is harmless and cannot bypass a new normal cooldown.
        self.fan(60)
        self.m.saved["last_command"] = 60
        self.m.pending = None
        before = len(self.commands)
        await self.m.boost(True)
        self.assertEqual(len(self.commands), before)

    async def test_stop_boost_keeps_current_co2_demand(self):
        await self.m.enabled(True)
        await self.m.boost()
        self.hass.states.async_set("sensor.co2", "1200", {"unit_of_measurement": "ppm"})
        await self.m.boost(True)
        self.assertEqual(self.commands[-1]["percentage"], 55)

    async def test_stop_boost_respects_fallback_and_full_humidity_demand(self):
        await self.m.enabled(True)
        await self.m.boost()
        self.hass.states.async_set("sensor.shower", "90", {"unit_of_measurement": "%"})
        await self.m.boost(True)
        self.assertEqual(self.commands[-1]["percentage"], 80)
        self.assertFalse(self.m.saved["boost_cancel_pending"])
        await self.m.boost()
        self.hass.states.async_set("input_boolean.home", "off")
        self.hass.states.async_set("sensor.shower", "unavailable")
        await self.m.boost(True)
        self.assertEqual(self.commands[-1]["percentage"], 30)

    async def test_stop_boost_survives_protection_and_restart(self):
        await self.m.enabled(True)
        await self.m.boost()
        self.hass.states.async_set("sensor.cell", "Defrost")
        await self.m.boost(True)
        self.assertEqual(len(self.commands), 1)
        self.assertTrue(self.m.saved["boost_cancel_pending"])
        other = Controller(self.hass, self.entry)
        await other.setup()
        try:
            self.assertTrue(other.saved["boost_cancel_pending"])
            self.hass.states.async_set("sensor.cell", "Heat Recovery")
            await other.tick()
            await self.hass.async_block_till_done()
            self.assertEqual(self.commands[-1]["percentage"], 30)
            self.assertFalse(other.saved["boost_cancel_pending"])
        finally:
            await other.close()

    async def test_stop_boost_does_not_overwrite_external_speed(self):
        await self.m.enabled(True)
        await self.m.boost()
        await self.m.tick()  # acknowledge boost before an external adjustment
        self.fan(42)
        await self.m.boost(True)
        self.assertEqual(len(self.commands), 1)
        self.assertEqual(self.m.state, "Manual hold")
        self.assertFalse(self.m.saved["boost_cancel_pending"])

    async def test_stop_boost_failed_save_does_not_send_command(self):
        await self.m.enabled(True)
        await self.m.boost()
        with patch.object(
            self.m.store, "async_save", AsyncMock(side_effect=OSError("disk full"))
        ):
            with self.assertRaises(OSError):
                await self.m.boost(True)
        self.assertEqual(len(self.commands), 1)
        self.assertGreater(self.m.saved["boost_until"], time.time())
        self.assertFalse(self.m.saved["boost_cancel_pending"])

    async def test_stop_boost_failure_remains_pending_and_visible(self):
        await self.m.enabled(True)
        await self.m.boost()

        async def fail(service):
            raise HomeAssistantError("offline")

        self.hass.services.async_register("fan", "set_percentage", fail)
        await self.m.boost(True)
        self.assertEqual(self.m.state, "Command failed")
        self.assertTrue(self.m.saved["boost_cancel_pending"])
        self.assertIn("offline", self.m.details["error"])
        self.assertGreater(self.m.saved["hold_until"], time.time())

    async def test_natural_boost_expiry_keeps_automatic_release_delay(self):
        await self.m.enabled(True)
        await self.m.boost()
        self.m.saved["boost_until"] = time.time() - 1
        await self.m.tick()
        self.assertEqual(len(self.commands), 1)
        self.assertIn("Holding airflow", self.m.details["notice"])

    async def test_boost_external_change_cancels(self):
        await self.m.boost()
        await self.m.tick()
        self.fan(42)
        await self.m.tick()
        self.assertEqual(self.m.state, "Manual hold")
        self.assertEqual(self.m.saved["boost_until"], 0)

    async def test_restart_persistence(self):
        await self.m.enabled(True)
        await self.m.boost()
        other = Controller(self.hass, self.entry)
        await other.setup()
        self.assertTrue(other.saved["enabled"])
        self.assertEqual(other.saved["boost_until"], self.m.saved["boost_until"])
        self.assertEqual(other.saved["boost_return"], 30)
        await other.close()

    async def test_failed_save_no_action(self):
        before = deepcopy(self.m.saved)
        with patch.object(
            self.m.store, "async_save", AsyncMock(side_effect=OSError("disk full"))
        ):
            with self.assertRaises(OSError):
                await self.m.boost()
        self.assertEqual(self.m.saved, before)
        self.assertEqual(self.commands, [])

    async def test_failed_command_hold_visible(self):
        async def fail(service):
            raise HomeAssistantError("offline")

        self.hass.services.async_register("fan", "set_percentage", fail)
        await self.m.boost()
        self.assertEqual(self.m.state, "Command failed")
        self.assertIn("offline", self.m.details["error"])
        self.assertGreater(self.m.saved["hold_until"], time.time())

    async def test_rejected_acknowledgement(self):
        self.m.saved["enabled"] = True
        self.m.pending = 50
        self.m.last_write = time.time() - 100
        await self.m.tick()
        self.assertEqual(self.m.state, "Manual hold")
        self.assertEqual(self.commands, [])

    async def test_corrupt_storage_not_replaced(self):
        with (
            patch.object(
                self.m.store,
                "async_load",
                AsyncMock(return_value={"enabled": True, "boost_until": "bad"}),
            ),
            patch.object(self.m.store, "async_save", AsyncMock()) as save,
        ):
            with self.assertRaises(ValueError):
                await self.m.setup()
            await self.m.close(persist=False)
            save.assert_not_awaited()


if __name__ == "__main__":
    unittest.main()
