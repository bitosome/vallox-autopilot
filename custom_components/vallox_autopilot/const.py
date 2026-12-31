"""Public integration constants; no installation-specific entities."""

DOMAIN = "vallox_autopilot"
VERSION = "0.11.0"
PLATFORMS = ["sensor", "switch", "button", "number", "binary_sensor"]
CARD_URL = "/vallox_autopilot/card.js"
# Native presets the controller may adjust. Home Assistant 2026.12 reports
# translation keys ("home") where earlier releases reported "Home".
CONTROLLED_PROFILES = frozenset({"home", "away"})


def controlled_profile(mode) -> bool:
    """Return whether a native preset is Home or Away, in either spelling."""
    return isinstance(mode, str) and mode.strip().lower() in CONTROLLED_PROFILES

DEFAULTS = {
    "sauna_current_threshold": 1.0,
    "sauna_on_seconds": 5,
    "sauna_off_minutes": 15,
    "sauna_speed": 40,
    "sauna_co2_release": 1200,
    "home_speed": 30,
    "away_speed": 10,
    "boost_speed": 80,
    "home_start": 56,
    "home_full": 66,
    "shower_start": 60,
    "shower_full": 75,
    "shower_delta_start": 8,
    "shower_delta_full": 20,
    "co2_start": 1000,
    "co2_full": 1400,
    "winter_below": 0,
    "winter_rh_reduction": 5,
    "ramp_up": 5,
    "ramp_down": 2,
    "release_minutes": 10,
    "boost_minutes": 15,
    "override_minutes": 30,
    "stale_minutes": 30,
}
# key: (minimum, maximum, step, unit, label)
NUMBERS = {
    "sauna_current_threshold": (0.1, 30, 0.1, "A", "Sauna current threshold"),
    "sauna_on_seconds": (1, 120, 1, "s", "Sauna activation delay"),
    "sauna_off_minutes": (1, 120, 1, "min", "Sauna release delay"),
    "sauna_speed": (10, 100, 1, "%", "Sauna maximum speed"),
    "sauna_co2_release": (600, 3000, 50, "ppm", "Sauna limit CO₂ release"),
    "home_speed": (10, 100, 1, "%", "Home speed"),
    "away_speed": (10, 100, 1, "%", "Away speed"),
    "boost_speed": (10, 100, 1, "%", "Boost speed"),
    "home_start": (30, 80, 1, "%", "Home humidity start"),
    "home_full": (35, 95, 1, "%", "Home humidity full boost"),
    "shower_start": (30, 90, 1, "%", "Shower humidity start"),
    "shower_full": (35, 99, 1, "%", "Shower humidity full boost"),
    "shower_delta_start": (1, 30, 1, "%", "Shower excess start"),
    "shower_delta_full": (2, 40, 1, "%", "Shower excess full boost"),
    "co2_start": (500, 2000, 50, "ppm", "CO₂ boost start"),
    "co2_full": (600, 3000, 50, "ppm", "CO₂ full boost"),
    "winter_below": (-20, 15, 1, "°C", "Winter outdoor threshold"),
    "winter_rh_reduction": (0, 15, 1, "%", "Winter humidity threshold reduction"),
    "ramp_up": (1, 30, 1, "%/min", "Speed increase"),
    "ramp_down": (1, 20, 1, "%/min", "Speed decrease"),
    "release_minutes": (1, 60, 1, "min", "Boost release delay"),
    "boost_minutes": (1, 120, 1, "min", "Manual boost duration"),
    "override_minutes": (5, 240, 5, "min", "External adjustment hold"),
    "stale_minutes": (5, 180, 5, "min", "Sensor freshness limit"),
}
BINDINGS = {
    "fan_entity": ("fan", False, True),
    "home_humidity_entities": ("sensor", True, True),
    "shower_humidity_entity": ("sensor", False, True),
    "co2_entity": ("sensor", False, True),
    "home_entity": (["input_boolean", "binary_sensor", "switch"], False, False),
    "sauna_entity": (["binary_sensor", "input_boolean", "switch"], False, False),
    "sauna_current_entities": ("sensor", True, False),
    "outdoor_entity": ("sensor", False, True),
    "supply_entity": ("sensor", False, False),
    "extract_entity": ("sensor", False, False),
    "actual_speed_entity": ("sensor", False, False),
    "supply_fan_speed_entity": ("sensor", False, False),
    "extract_fan_speed_entity": ("sensor", False, False),
    "post_heater_entity": ("binary_sensor", False, False),
    "cell_entity": ("sensor", False, True),
    "filter_entity": ("sensor", False, False),
}
