# Changelog

## 0.11.0 — 2026-12-31

- One tile, one grid, as in Space Hub: every reading, action and page is the same tile with its icon in a round disc on the left, three to a row. Home, Shower, CO₂, Outside, Supply air and Extract air fill two rows; Boost, History and Details fill the third.
- Home and shower humidity are labelled Home and Shower at every width; a screen reader still hears the full names. Where a tile is narrow, from 1,000 ppm on, the unit of CO₂ stands in its label, so the row keeps its height.
- The green, amber or red dot of a reading is now the tint of its disc. Screen readers hear the same words as before: In range, Watch, Needs attention.
- Boost is a tile. While it runs, the disc is lit and the tile counts down the minutes; press it again to end the boost. The exact end time is in its tooltip and in Details. Resume auto stays with the fan setting and shows only while a manual change is held.
- The fan disc stands on the left of the fan setting. Fan speeds and the post-heater are small readings with their icons under the bar. The disc in the header is lit while the fan runs.
- When the unit does not report its fan setting, the main tile shows a red alert disc and no longer glows.
- Settings: curves, setting groups, single settings and Native controls are rows with an icon on the left. The settings of a page share one tile, each on one line with its unit in the field, also on a phone. Save appears under a setting once its value is changed, and Enter saves too. A tap on a name or its icon goes to the field. An error, or the wait for Home Assistant, is shown at the setting it belongs to instead of under the page.
- A minus sign or a decimal sign typed in a setting no longer disappears. Before, a winter threshold of -5 could only be typed as 5.
- Home and Away curves are one choice of two. The speeds they can request, and that changes are shared and save automatically, are in the note under the curves.
- Curve editor: points, fields, the Compare box and the buttons have the family look, and the words in the graph no longer grow on a wide screen.
- History: the period is one choice of three buttons, and the graph buttons fill two rows on a phone.
- Details: plain rows, with the note under them and Recent decisions last. The filter date and the native states are written in words instead of as raw values.
- The fallback notice names each failed sensor with its reason, and the sensor's red tile opens it. An input without a tile of its own is a row under the notice. Controller messages are notices.
- Needs `@bitosome/ha-card-ui` 2.0.0.

## 0.10.0 — 2026-12-30

- Space Hub look: opaque tiles with 16px corners and 8px gaps. While air is moving, the fan disc is filled in the colour of the glow, and the fan bar has the same colour.
- The label of a running heater uses the text colour; the tint shows that it is on. The fan speeds on the curve editor's points are easier to read.
- Uses `@bitosome/ha-card-ui` 1.14.0.

## 0.9.0 — 2026-12-26

- Limit automatic fan speed while the sauna is on. New shared settings **Sauna maximum speed** (40%) and **Sauna limit CO₂ release** (1200 ppm) apply after the update; set the maximum to 100% to keep the previous behavior.
- Lower a fan that is above the limit at once instead of after the release delay. Lift the limit while CO₂ is high and restore it 100 ppm below the release level. Manual boost, manual holds, sensor fallback and native protection keep priority.
- Show the limit, or that high CO₂ has lifted it, in the card's sauna notice. Status exposes `sauna_speed_limit` and `sauna_limit_lifted`.

## 0.8.2 — 2026-12-09

- Keep automatic control with Home Assistant 2026.12, whose Vallox integration reports native presets as `home`/`away` and cell states as `heat_recovery`/`defrosting`. Home/Away checks in the controller, manual boost and binding validation now accept either spelling; Boost, Fireplace, Extra, Auto, defrost and unavailable states still hand control to the unit.
- Preserve ventilation algorithms, entity contracts, settings, curves and the card.

## 0.8.1 — 2026-11-03

- Bundle shared UI 1.5.0. The fan setting bar is the shared family level meter: the same 6px track as the vehicle battery bars, announced as a meter to assistive technology. Unselected history and curve toggle pills keep their label centred.
- Preserve ventilation algorithms, entity contracts, settings and curves.

## 0.8.0 — 2026-11-03

- Bundle shared UI 1.4.0. Show sauna, sensor-fallback, error and setup messages as shared notices with severity icons; list unusable fallback inputs directly below the notice instead of a collapsed section, outside its live region so changing stale-input minutes are not re-announced.
- Show a spinner and progress label on Boost, End boost, Resume auto and setting Save while the request is pending, with the same busy state for assistive technology.
- Keep History loading, no-sensor and failed states distinct, with one Try again action and no repeated History heading. Curve save errors use the same notice with Try again and Reload shared curve.
- Mark selected history graphs, Home/Away curves and curve points with shared toggle pills.
- Format readings, fan RPM, boost end and decision times with the Home Assistant profile language, number format, 12/24-hour clock and time zone; decisions from earlier days include their date. Missing readings say `Unavailable` in the curve editor too.
- Use the shared success, warning, error and active colours for status dots and the activation glow, the heating colour for an active post-heater, the Home Assistant font and larger curve labels, and a chevron for Recent decisions.
- Preserve ventilation algorithms, entity contracts, settings, response curves and curve editing behavior.

## 0.7.5 — 2026-11-01

- Replace the ambiguous fan artwork with a clear ventilation grille and airflow mark. Supply matching light/dark, standard and high-resolution PNGs from editable SVG sources.
- Preserve all ventilation controls, card behavior and integration settings.

## 0.7.4 — 2026-10-26

- Bound activation glows to the outer dashboard card so they cannot wash over neighboring cards. Keep internal tile gaps, focus rings and native top-layer dialogs visible.

## 0.7.3 — 2026-10-26

- Bundle shared UI 1.0.1 to keep notices above activation glows while retaining existing controls and domain behavior.

## 0.7.2

- Open Airflow, Sauna and Winter & timing as shallow Settings child pages with visible number fields and explicit per-setting Save actions.
- Keep typed drafts through telemetry and failed requests. Validate bounds, detect external changes, and wait for Home Assistant readback before reporting a save; never write on blur.
- Guard Back/X while a request is pending or a draft is unsaved, with a bounded confirmation timeout that retains the draft.
- Correct modal-launcher semantics and restore touch focus to the clicked opener. Keep 44px controls and bounded, compact settings at mobile and landscape sizes.
- Preserve ventilation algorithms, entity contracts, response curves and native protection controls.

## 0.7.1

- Let Settings size to its content while retaining a bounded scrollable body. Keep dedicated height for charts and curve editing.

## 0.7.0

- Bundle the pinned `@bitosome/ha-card-ui` library instead of maintaining copied UI implementations.
- Open Settings, Details and History in a shared native modal with consistent Back/X, safe-area sizing, route focus and scroll restoration.
- Keep live ventilation readings on the main card. Edit response curves as child pages, retaining drafts and guarding pending saves or unsaved changes on Back, X, Escape and native-control handoff.
- Preserve fan settings, measured RPM, heater feedback, server bindings and revision-aware curve saves.

## 0.6.3

- Adopt the versioned Space Hub header, metric, telemetry, surface, action and navigation primitives; retain independent builds with verified provenance.
- Align settings/history/details icons, mobile touch targets and number-field sizing with the common card guide.
- Show unavailable readings with neutral status and omit dead controls for unbound data. Preserve native fan settings, measured RPM, heater state and shared curve behavior.
- Format maintained presentation sources and enforce formatting in checks.

## 0.5.5

- Match the heat-pump header padding, subtitle spacing and centered icon alignment while preserving a full-size Home/Away touch target.

## 0.5.2

- Replace the generic filter icon with original ventilation fan artwork, with light/dark variants and 256/512 px assets.

## 0.4.7

- Bundle ventilation brand icons for light and dark themes at standard and high resolution.

## 0.4.6

- Move section tabs below the content to match the heat-pump card navigation.

## 0.4.5

- Classify Autopilot as a service so configured controllers appear on the Integrations page, preserving existing entries and settings.

## 0.4.4

- Compact the speed tile and place Boost alongside a clearly labelled native speed setting.
- Display Vallox-reported operating speed as the main value and bar, independently of the profile setting.
- Read the live speed sensor when available; never substitute a setting for unavailable feedback.

## 0.4.3

- Remove the Auto toggle and demand reason from the speed tile, preserving automatic control.

## 0.4.2

- Match the main speed and bar to the native fan adjustment value, labelled Fan speed setting.
- Keep unit-reported speed in Details; remove the request/demand subline.
- Keep metric status dots and accessible status descriptions without text badges.

## 0.4.0

- Replace threshold sliders with directly draggable multi-point response curves, with point addition/removal, touch/keyboard controls and precise numeric editing.
- Independently edit Home/Away occupancy responses for humidity, shower rise and CO₂.
- Apply validated piecewise interpolation in the controller; retain existing demand unchanged until edited.
- Persist shared curves with revision checks, save-failure feedback and conflict recovery. Keep native protections, sauna inhibition, global bounds and ramp/cooldown.


## 0.3.3

- Add a subtle theme-coloured fan and airflow animation to the main tile, paced by reported fan speed.
- Keep unavailable/stopped fans still and honour reduced-motion preferences; preserve all controls and readings.

## 0.3.1

- Stop boost immediately returns to current automatic demand instead of waiting through the normal cooldown and slow ramp-down.
- Preserve pending cancellation across restart/native protection, respect external fan changes, and retain visible command failures.
- Automatic timer expiry retains the normal gradual release; Auto-off cancellation restores the pre-boost speed.

## 0.3.0

- Editable Home/Away fan-response curves for house humidity, shower humidity, shower rise and CO₂, with current readings and winter offsets.
- Fix false stale-input fallback for unchanged readings from connected ESPHome devices; offline and invalid readings remain guarded.
- Name affected sensors in fallback details and distinguish unknown sauna state from an active sauna.
- Report Sensor fallback when missing inputs raise the Away baseline.

## 0.2.1

- Fix clearing optional entity bindings in the native options form: suggested values no longer reinsert removed legacy sources.

## 0.2.0

- Added persistent shared Home mode switch for scene control without a legacy helper.
- Added Sauna active sensor derived directly from heater current sensors, with configurable activation and cooldown delays and conservative restart recovery.
- Optional external occupancy/sauna inputs remain supported; self-referential mappings are rejected.
- Card exposes Home/Away control, sauna state and detector settings.

## 0.1.0

- Configurable native-Vallox demand controller with separate house/shower humidity, relative shower excess, CO₂ and occupancy baselines.
- Gradual speed changes, cooldown, sauna inhibition of controller humidity demand and configurable winter thresholds.
- Timed boost, external manual hold, conservative sensor fallback and native profile/defrost protection.
- Shared persistent entity settings, restart-safe timers and recent decision history.
- Bundled HACS card using Space Hub tokens/glows and the NIBE hierarchy, with RAG badges, native controls and settings.
