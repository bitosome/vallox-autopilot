import { LitElement, html, css, nothing } from "lit";
import { live } from "lit/directives/live.js";
import {
  designTokens,
  UI_ICONS,
  familyStyles,
  buildGlow,
  tileGlow,
  GLOW_COLORS,
  actionPill,
  actionTile,
  metricTile,
  navigationTile,
  navigationRow,
  controlRow,
  factRow,
  telemetry,
  disclosure,
  levelMeter,
  mainReading,
  notice,
  asyncState,
  FamilyFlowController,
  renderFamilyDialog,
  showEntityMoreInfo,
  formatHassNumber,
  formatHassTime,
  formatHassDate,
  formatHassDateTime,
  humanizeState,
  isEntityUnavailable,
  UNAVAILABLE_TEXT,
  NOT_CONFIGURED_TEXT,
  type FormatHass,
  type Tone,
} from "@bitosome/ha-card-ui";
import { styles } from "./styles";
import type { ResponseCurves } from "./curves";
import "./curves";
import "./history";
type State = { state: string; attributes: Record<string, any> };
type Hass = FormatHass & {
  states: Record<string, State>;
  entities?: Record<
    string,
    { platform?: string; config_entry_id?: string; unique_id?: string }
  >;
  callService: (
    domain: string,
    service: string,
    data: Record<string, unknown>,
  ) => Promise<unknown>;
};
const icon = (name: string) =>
  html`<ha-icon icon=${name} aria-hidden="true"></ha-icon>`;
const value = (hass: Hass | undefined, n: any, unit = "") =>
  typeof n === "number" && Number.isFinite(n)
    ? `${formatHassNumber(hass, n, { maximumFractionDigits: 1 })}${unit}`
    : UNAVAILABLE_TEXT;
// Clock time for today's events; older events also name their date.
const when = (hass: Hass | undefined, seconds: number) =>
  formatHassDate(hass, seconds * 1000) === formatHassDate(hass, Date.now())
    ? formatHassTime(hass, seconds * 1000)
    : formatHassDateTime(hass, seconds * 1000, { year: false });
const validNumber = (n: any, min = 0, max = Infinity): number | null =>
  typeof n === "number" && Number.isFinite(n) && n >= min && n <= max
    ? n
    : null;
/** Time left of a boost, in the unit its length is set in. */
const timeLeft = (seconds: number) => {
  const minutes = Math.ceil((seconds * 1000 - Date.now()) / 60000);
  return minutes > 0 ? `${minutes} min left` : "Ending…";
};
const RAG: Record<string, { tone: Tone; status: string }> = {
  green: { tone: "success", status: "In range" },
  amber: { tone: "warning", status: "Watch" },
  red: { tone: "error", status: "Needs attention" },
};
const settingGroups = {
  airflow: {
    label: "Airflow",
    icon: "mdi:fan",
    keys: ["home_speed", "away_speed", "boost_speed", "boost_minutes"],
  },
  sauna: {
    label: "Sauna",
    icon: "mdi:heat-wave",
    keys: [
      "sauna_speed",
      "sauna_co2_release",
      "sauna_current_threshold",
      "sauna_on_seconds",
      "sauna_off_minutes",
    ],
  },
  timing: {
    label: "Winter & timing",
    icon: "mdi:snowflake-thermometer",
    keys: [
      "winter_below",
      "winter_rh_reduction",
      "ramp_up",
      "ramp_down",
      "release_minutes",
      "override_minutes",
      "stale_minutes",
    ],
  },
} as const;
type SettingGroup = keyof typeof settingGroups;
const settingIcons: Record<
  (typeof settingGroups)[SettingGroup]["keys"][number],
  string
> = {
  home_speed: "mdi:home-outline",
  away_speed: "mdi:home-export-outline",
  boost_speed: "mdi:fan-plus",
  boost_minutes: "mdi:timer-outline",
  sauna_speed: "mdi:fan",
  sauna_co2_release: "mdi:molecule-co2",
  sauna_current_threshold: "mdi:current-ac",
  sauna_on_seconds: "mdi:timer-play-outline",
  sauna_off_minutes: "mdi:timer-off-outline",
  winter_below: "mdi:snowflake-thermometer",
  winter_rh_reduction: "mdi:water-minus-outline",
  ramp_up: "mdi:trending-up",
  ramp_down: "mdi:trending-down",
  release_minutes: "mdi:timer-sand",
  override_minutes: "mdi:hand-back-right-outline",
  stale_minutes: "mdi:clock-alert-outline",
};
type DialogPage =
  | "settings"
  | "history"
  | "details"
  | "curve"
  | `group:${SettingGroup}`;
type NumberDraft = { entity: string; base: string; value: string };
/** What went wrong with one setting: shown under it, and gone with its page. */
type SettingError = { key: string; message: string };
type SettingRequest = {
  key: string;
  entity: string;
  value: number;
  accepted: boolean;
  /** The keyboard was at the setting when it was saved. */
  focused: boolean;
  timer?: ReturnType<typeof setTimeout>;
};
export class ValloxAutopilotCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { state: true },
    error: { state: true },
    busy: { state: true },
    pendingAction: { state: true },
    decisionsOpen: { state: true },
    settingError: { state: true },
  };
  hass?: Hass;
  config?: { entity: string; name?: string };
  private curveTitle = "Response curve";
  private numberDrafts: Record<string, NumberDraft> = {};
  private settingRequest?: SettingRequest;
  settingError?: SettingError;
  private settingsGeneration = 0;
  private flow = new FamilyFlowController<DialogPage>(this, {
    guard: () => {
      if (this.settingRequest)
        return {
          pending: true,
          message: "Wait for the setting to be confirmed before leaving.",
        };
      if (Object.values(this.numberDrafts).some((draft) => this.isDirty(draft)))
        return {
          dirty: true,
          message:
            "Discard unsaved settings? Saved values stay in Home Assistant.",
          discard: () => {
            this.numberDrafts = {};
          },
        };
      return this.curveEditor()?.navigationGuard();
    },
    onChange: (route, previous) => {
      if (previous === "curve" && route !== "curve")
        this.curveEditor()?.returnToOverview();
      if (previous?.startsWith("group:") && route !== previous) {
        this.numberDrafts = {};
        this.settingError = undefined;
      }
      if (route !== "details") this.decisionsOpen = false;
    },
  });
  get tab() {
    return this.flow.current === "curve" ||
      this.flow.current?.startsWith("group:")
      ? "settings"
      : (this.flow.current ?? "overview");
  }
  private curveEditor() {
    return this.renderRoot.querySelector<ResponseCurves>(
      "vallox-response-curves",
    );
  }
  error = "";
  busy = false;
  /** Button key of the press in flight, for its pending presentation only. */
  pendingAction = "";
  decisionsOpen = false;
  private boostTimer?: ReturnType<typeof setTimeout>;
  static styles = [designTokens, styles];
  setConfig(config: any) {
    if (!config.entity?.startsWith("sensor."))
      throw new Error("Select the Vallox Autopilot status sensor");
    this.settingsGeneration++;
    this.clearSettingRequest();
    this.numberDrafts = {};
    this.settingError = undefined;
    this.error = "";
    this.flow.forceClose(false);
    this.config = config;
  }
  connectedCallback() {
    super.connectedCallback();
    // The minutes left may have changed while the card was away.
    this.requestUpdate();
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    clearTimeout(this.boostTimer);
    this.settingsGeneration++;
    this.clearSettingRequest();
  }
  /** The minutes left count down also while no reading changes. */
  private followBoost() {
    clearTimeout(this.boostTimer);
    const left = (this.attrs.boost_until ?? 0) * 1000 - Date.now();
    if (left > 0 && this.isConnected)
      this.boostTimer = setTimeout(
        () => this.requestUpdate(),
        (left % 60000) + 50,
      );
  }
  protected updated() {
    this.acknowledgeSetting();
    this.followBoost();
    // Only untouched fields follow live telemetry. Typed drafts are user-owned.
    let refreshed = false;
    for (const [key, draft] of Object.entries(this.numberDrafts)) {
      const meta = this.numberMeta(key);
      if (
        !this.isDirty(draft) &&
        meta &&
        meta.entity === draft.entity &&
        meta.state.state !== draft.base &&
        this.settingRequest?.key !== key
      ) {
        this.numberDrafts[key] = {
          entity: draft.entity,
          base: meta.state.state,
          value: meta.state.state,
        };
        refreshed = true;
      }
    }
    if (refreshed) this.requestUpdate();
  }
  private clearSettingRequest() {
    if (this.settingRequest?.timer) clearTimeout(this.settingRequest.timer);
    if (this.settingRequest) this.flow.notice = "";
    if (this.settingRequest?.focused) this.refocus(this.settingRequest.key);
    this.settingRequest = undefined;
    this.busy = false;
  }
  /** The field is disabled while Home Assistant answers, and Save goes away: the focus returns to the field. */
  private refocus(key: string) {
    this.requestUpdate();
    void this.updateComplete.then(() => {
      const root = this.renderRoot as ShadowRoot;
      if (!root.activeElement || root.activeElement.localName === "dialog")
        root.querySelector<HTMLElement>(`#setting-${key}`)?.focus();
    });
  }
  private isDirty(draft: NumberDraft) {
    if (draft.value === draft.base) return false;
    return (
      draft.value.trim() === "" || Number(draft.value) !== Number(draft.base)
    );
  }
  private numberMeta(key: string) {
    const entity = this.entity(key, "number");
    const state = entity ? this.hass?.states[entity] : undefined;
    if (!entity || !state) return undefined;
    const min = state.attributes.min,
      max = state.attributes.max,
      step = state.attributes.step;
    const available =
      state.state.trim() !== "" &&
      Number.isFinite(Number(state.state)) &&
      typeof min === "number" &&
      Number.isFinite(min) &&
      typeof max === "number" &&
      Number.isFinite(max) &&
      min <= max &&
      typeof step === "number" &&
      Number.isFinite(step) &&
      step > 0;
    return {
      entity,
      state,
      min,
      max,
      step,
      available,
      label: String(
        state.attributes.friendly_name ?? key.replaceAll("_", " "),
      ).replace(/^Vallox Autopilot /, ""),
      unit: String(state.attributes.unit_of_measurement ?? ""),
    };
  }
  private openGroup(group: SettingGroup) {
    if (this.busy || !this.flow.push(`group:${group}`)) return;
    this.settingError = undefined;
    this.numberDrafts = {};
    for (const key of settingGroups[group].keys) {
      const meta = this.numberMeta(key);
      if (meta)
        this.numberDrafts[key] = {
          entity: meta.entity,
          base: meta.state.state,
          value: meta.state.state,
        };
    }
  }
  private reloadNumber(key: string) {
    const meta = this.numberMeta(key);
    if (!meta || this.busy) return;
    this.numberDrafts[key] = {
      entity: meta.entity,
      base: meta.state.state,
      value: meta.state.state,
    };
    this.settingError = undefined;
    this.requestUpdate();
  }
  private async saveNumber(key: string) {
    const fail = (message: string) => (this.settingError = { key, message });
    const draft = this.numberDrafts[key],
      meta = this.numberMeta(key);
    if (this.busy || !draft || !this.isDirty(draft)) return;
    if (!meta?.available || meta.entity !== draft.entity) {
      fail(
        "This setting is unavailable or its mapping changed. Reload its current value before saving.",
      );
      return;
    }
    if (Number(meta.state.state) !== Number(draft.base)) {
      fail(
        `${meta.label} changed elsewhere. Reload its current value before saving.`,
      );
      return;
    }
    const next = Number(draft.value),
      steps = (next - meta.min) / meta.step;
    if (
      !draft.value.trim() ||
      !Number.isFinite(next) ||
      next < meta.min ||
      next > meta.max ||
      Math.abs(steps - Math.round(steps)) > 1e-6
    ) {
      fail(
        `Enter a value from ${meta.min} to ${meta.max}, in steps of ${meta.step}.`,
      );
      return;
    }
    const generation = this.settingsGeneration;
    const active = (this.renderRoot as ShadowRoot).activeElement;
    const request: SettingRequest = {
      key,
      entity: meta.entity,
      value: next,
      accepted: false,
      // Not after a press on Save: a phone would open its keyboard again.
      focused:
        active?.id === `setting-${key}` ||
        !!active?.matches(`.setting-save :focus-visible`),
    };
    this.settingRequest = request;
    this.busy = true;
    this.settingError = undefined;
    request.timer = setTimeout(() => {
      if (this.settingRequest !== request) return;
      this.clearSettingRequest();
      fail(
        "No confirmation received. Your draft is kept; check the current value before retrying.",
      );
    }, 15000);
    try {
      await this.hass!.callService("number", "set_value", {
        entity_id: request.entity,
        value: next,
      });
      if (
        generation !== this.settingsGeneration ||
        this.settingRequest !== request
      )
        return;
      request.accepted = true;
      this.acknowledgeSetting();
      this.requestUpdate();
    } catch (error) {
      if (
        generation !== this.settingsGeneration ||
        this.settingRequest !== request
      )
        return;
      this.clearSettingRequest();
      fail(error instanceof Error ? error.message : String(error));
    }
  }
  private acknowledgeSetting() {
    const request = this.settingRequest;
    if (!request?.accepted) return;
    const meta = this.numberMeta(request.key);
    if (
      !meta?.available ||
      meta.entity !== request.entity ||
      Math.abs(Number(meta.state.state) - request.value) > 1e-6
    )
      return;
    this.numberDrafts[request.key] = {
      entity: request.entity,
      base: meta.state.state,
      value: meta.state.state,
    };
    this.clearSettingRequest();
    this.requestUpdate();
  }
  static getStubConfig(hass: Hass) {
    return {
      entity: Object.keys(hass.states).find(
        (id) => hass.states[id].attributes.controller === "vallox_autopilot",
      ),
    };
  }
  static getConfigElement() {
    return document.createElement("vallox-autopilot-card-editor");
  }
  getCardSize() {
    return 6;
  }
  private get state() {
    return this.hass?.states[this.config?.entity ?? ""];
  }
  private get attrs() {
    return this.state?.attributes ?? {};
  }
  private entity(key: string, domain: string) {
    const id = this.attrs.entities?.[key];
    return typeof id === "string" &&
      id.startsWith(domain + ".") &&
      this.hass?.states[id]
      ? id
      : undefined;
  }
  private async act(
    key: string,
    domain: string,
    service: string,
    data: Record<string, unknown> = {},
  ) {
    const entity = this.entity(key, domain);
    if (!entity || this.busy) return;
    this.error = "";
    this.busy = true;
    this.pendingAction = key;
    try {
      await this.hass!.callService(domain, service, {
        entity_id: entity,
        ...data,
      });
    } catch (e) {
      this.error = e instanceof Error ? e.message : String(e);
    } finally {
      this.busy = false;
      this.pendingAction = "";
    }
  }
  private show(page: DialogPage, opener?: HTMLElement) {
    const opened = this.flow.active
      ? this.flow.push(page)
      : this.flow.open(page, opener);
    if (opened) this.error = "";
  }
  private more(entity: string | undefined) {
    if (entity) this.flow.handoff(() => showEntityMoreInfo(this, entity));
  }
  private dialog(setting: number | null, speed: number | null) {
    const route = this.flow.current;
    const group = route?.startsWith("group:")
      ? (route.slice(6) as SettingGroup)
      : undefined;
    const content = group
      ? this.settingsGroup(group)
      : route === "settings" || route === "curve"
        ? this.settings()
        : route === "history"
          ? html`<vallox-ventilation-history
              .hass=${this.hass}
              .readings=${this.attrs}
            ></vallox-ventilation-history>`
          : this.details(setting, speed);
    return renderFamilyDialog(this.flow, {
      title: group
        ? settingGroups[group].label
        : route === "curve"
          ? this.curveTitle
          : route === "history"
            ? "History"
            : route === "details"
              ? "Details"
              : "Settings",
      content: html`<div class="modal-content">${content}</div>`,
      wide: route === "history" || route === "curve",
      long: route === "history" || route === "curve",
    });
  }
  /** One reading: a tile of the grid. Its status tints the disc, and is said in words. */
  private metric(options: {
    label: string;
    /** What the short label leaves out, for a screen reader: "Home" is "Home humidity". */
    kind?: string;
    reading: unknown;
    unit: string;
    icon: string;
    rag?: string;
    entity?: string;
  }) {
    const { label, kind, unit, entity } = options;
    const known =
      !["unknown", "unavailable"].includes(
        this.state?.state ?? "unavailable",
      ) &&
      typeof options.reading === "number" &&
      Number.isFinite(options.reading);
    const text = known ? value(this.hass, options.reading) : UNAVAILABLE_TEXT;
    const rated = known ? RAG[options.rag ?? ""] : undefined;
    // In a third of a phone a unit does not fit beside "1,240": it stands in the label there.
    const long = known && Math.abs(options.reading as number) >= 1000;
    const tile = metricTile({
      label,
      shortLabel: long ? `${label} ${unit}` : undefined,
      className: long ? "long-value" : undefined,
      value: text,
      unit: known ? unit : undefined,
      icon: options.icon,
      available: known,
      ...rated,
      onClick: entity ? () => this.more(entity) : undefined,
      ariaLabel: entity
        ? `${kind ? `${label} ${kind}` : label}: ${text}${known ? ` ${unit}` : ""}${rated ? `; ${rated.status}` : ""}. Open details`
        : undefined,
    });
    // A tile that is not a button has no name of its own, so the word is said before it.
    return kind && !entity
      ? html`<div class="family-tile-wrap">
          <span class="family-visually-hidden">${kind}</span>${tile}
        </div>`
      : tile;
  }
  /** Details are plain facts; one with an entity opens it. */
  private fact(label: string, n: unknown, unit = "", entity?: string) {
    const known = typeof n === "number" && Number.isFinite(n);
    const text = typeof n === "string" ? n : value(this.hass, n);
    return factRow({
      label,
      value: text,
      unit: known ? unit : undefined,
      missing: [UNAVAILABLE_TEXT, NOT_CONFIGURED_TEXT].includes(text),
      onClick: entity ? () => this.more(entity) : undefined,
      ariaLabel: entity
        ? `${label}: ${text}${known ? unit : ""}. Open details`
        : undefined,
    });
  }
  /** The unit reports the date of the next filter change. */
  private filterService() {
    const id = this.attrs.bindings?.filter_entity;
    if (!id) return NOT_CONFIGURED_TEXT;
    if (isEntityUnavailable(this.hass, id)) return UNAVAILABLE_TEXT;
    const state = this.hass!.states[id].state;
    return /^\d{4}-\d{2}-\d{2}/.test(state)
      ? formatHassDate(this.hass, Date.parse(state))
      : humanizeState(state);
  }
  private fanTelemetry(
    supply: number | null,
    extract: number | null,
    heater: boolean | null,
  ) {
    const b = this.attrs.bindings ?? {};
    const rpm = (n: number | null) =>
      n === null
        ? UNAVAILABLE_TEXT
        : `${formatHassNumber(this.hass, n, { digits: 0 })} rpm`;
    const items = [
      {
        entity: b.supply_fan_speed_entity,
        label: "Supply fan",
        value: rpm(supply),
        icon: "mdi:fan",
      },
      {
        entity: b.extract_fan_speed_entity,
        label: "Extract fan",
        value: rpm(extract),
        icon: "mdi:fan",
      },
      {
        entity: b.post_heater_entity,
        label: "Post-heater",
        value: heater === null ? UNAVAILABLE_TEXT : heater ? "Active" : "Off",
        icon: "mdi:radiator",
        on: heater === true,
        activeTone: "heat" as const,
      },
    ].filter((item) => item.entity);
    return items.length
      ? telemetry({
          label: "Measured fan speeds and heater",
          items: items.map(({ entity, ...item }) => ({
            ...item,
            missing: item.value === UNAVAILABLE_TEXT,
            ariaLabel: `${item.label}: ${item.value}`,
            onClick: () => this.more(entity),
          })),
        })
      : nothing;
  }
  private settings() {
    const a = this.attrs;
    return html`<vallox-response-curves
        .flowEmbedded=${true}
        .hass=${this.hass}
        @curve-open=${(event: CustomEvent<{ title: string }>) => {
          this.curveTitle = event.detail.title;
          this.flow.push("curve");
        }}
        .settings=${a.settings ?? {}}
        .readings=${a}
        .curves=${a.response_curves ?? {}}
        .revisions=${a.curve_revisions ?? {}}
        .winter=${!!a.winter}
        .inhibited=${!!a.sauna_inhibited}
        .busy=${this.busy}
        .saveCurve=${async (detail: any) => {
          await this.hass!.callService(
            "vallox_autopilot",
            "set_response_curve",
            { entity_id: this.config!.entity, ...detail },
          );
        }}
      ></vallox-response-curves>
      <div class="settings-overview" ?hidden=${this.flow.current === "curve"}>
        ${(Object.keys(settingGroups) as SettingGroup[])
          .filter((group) =>
            settingGroups[group].keys.some((key) => this.numberMeta(key)),
          )
          .map((group) =>
            navigationRow({
              label: settingGroups[group].label,
              icon: settingGroups[group].icon,
              disabled: this.busy,
              onClick: () => this.openGroup(group),
            }),
          )}
        ${navigationRow({
          label: "Native controls",
          icon: "mdi:air-filter",
          hasPopup: false,
          disabled: !a.bindings?.fan_entity,
          onClick: () => this.more(a.bindings?.fan_entity),
        })}
        <p class="family-hint">
          Shared settings save in Home Assistant. Configure sensor and occupancy
          mappings in the integration’s options.
        </p>
      </div>`;
  }
  private settingsGroup(group: SettingGroup) {
    return html`<section class="family-surface family-group">
      ${settingGroups[group].keys.map((key) => {
        const draft = this.numberDrafts[key],
          meta = this.numberMeta(key);
        if (!draft) return nothing;
        const label = meta?.label ?? key.replaceAll("_", " ");
        const conflict =
          !!meta &&
          (meta.entity !== draft.entity ||
            Number(meta.state.state) !== Number(draft.base));
        const dirty = this.isDirty(draft);
        const request =
          this.settingRequest?.key === key ? this.settingRequest : undefined;
        return html`<div class="setting-field">
          ${controlRow({
            label,
            icon: settingIcons[key],
            for: `setting-${key}`,
            control: html`<span
              class="family-unit-field"
              style=${`--unit-length:${meta?.unit.length ?? 0}`}
              ><input
                id=${`setting-${key}`}
                class="family-input"
                type="number"
                inputmode="decimal"
                required
                aria-label=${label}
                .value=${live(draft.value)}
                min=${meta?.min ?? nothing}
                max=${meta?.max ?? nothing}
                step=${meta?.step ?? nothing}
                ?disabled=${this.busy ||
                !meta?.available ||
                meta.entity !== draft.entity}
                @input=${(event: Event) => {
                  draft.value = (event.target as HTMLInputElement).value;
                  this.settingError = undefined;
                  this.requestUpdate();
                }}
                @keydown=${(event: KeyboardEvent) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    void this.saveNumber(key);
                  }
                }}
              /><span>${meta?.unit ?? ""}</span></span
            >`,
          })}
          ${dirty || request
            ? html`<div class="setting-save">
                <p class="family-hint" role="status">
                  ${request?.accepted
                    ? "Waiting for Home Assistant to confirm…"
                    : "Not saved yet."}
                </p>
                ${actionPill({
                  label: "Save",
                  primary: true,
                  ariaLabel: `Save ${label}`,
                  disabled: this.busy || !meta?.available || conflict,
                  pending: !!request,
                  pendingLabel: "Saving…",
                  onClick: () => this.saveNumber(key),
                })}
              </div>`
            : nothing}
          ${!meta?.available
            ? notice({
                message: "This setting is unavailable.",
                tone: "warning",
              })
            : conflict
              ? notice({
                  message: `Changed elsewhere: ${meta.state.state} ${meta.unit}. Your draft is kept.`,
                  tone: "warning",
                  action: {
                    label: "Reload current value",
                    onClick: () => this.reloadNumber(key),
                  },
                })
              : nothing}
          ${this.settingError?.key === key
            ? notice({ message: this.settingError.message, tone: "error" })
            : nothing}
        </div>`;
      })}
    </section>`;
  }
  private overview() {
    const a = this.attrs,
      b = a.bindings ?? {};
    return html`<div class="family-tile-grid">
      ${this.metric({
        label: "Home",
        kind: "humidity",
        reading: a.home_humidity,
        unit: "%",
        icon: "mdi:water-percent",
        rag: a.home_rag,
        entity: this.entity("home_humidity", "sensor"),
      })}${this.metric({
        label: "Shower",
        kind: "humidity",
        reading: a.shower_humidity,
        unit: "%",
        icon: "mdi:shower-head",
        rag: a.shower_rag,
        entity: b.shower_humidity_entity,
      })}${this.metric({
        label: "CO₂",
        reading: a.co2,
        unit: "ppm",
        icon: "mdi:molecule-co2",
        rag: a.co2_rag,
        entity: b.co2_entity,
      })}${this.metric({
        label: "Outside",
        reading: a.outdoor_temperature,
        unit: "°C",
        icon: "mdi:thermometer",
        entity: b.outdoor_entity,
      })}${this.metric({
        label: "Supply air",
        reading: a.supply_temperature,
        unit: "°C",
        icon: "mdi:home-import-outline",
        entity: b.supply_entity,
      })}${this.metric({
        label: "Extract air",
        reading: a.extract_temperature,
        unit: "°C",
        icon: "mdi:home-export-outline",
        entity: b.extract_entity,
      })}
    </div>`;
  }
  /**
   * Auto runs without some of its inputs. A sensor whose own tile is red is named here with the
   * reason, and its tile opens it; an input without a tile is a row that opens it.
   */
  private fallback() {
    const a = this.attrs,
      b = a.bindings ?? {};
    const tiles: [string | undefined, unknown][] = [
      [b.shower_humidity_entity, a.shower_humidity],
      [b.co2_entity, a.co2],
      [b.outdoor_entity, a.outdoor_temperature],
    ];
    const named: any[] = [],
      rows: any[] = [];
    for (const issue of a.input_issues ?? [])
      (tiles.some(
        ([entity, reading]) =>
          entity === issue.entity_id && typeof reading !== "number",
      )
        ? named
        : rows
      ).push(issue);
    // Minutes without an update change with every refresh: they are not announced again each time.
    return html`${notice({
      title: `Sensor fallback · minimum ${a.settings?.home_speed ?? 30}%`,
      message:
        "Some inputs cannot be used. Auto keeps at least the Home airflow; higher valid demands still apply.",
      tone: "warning",
      body: named.length
        ? html`<div aria-live="off">
            ${named.map(
              (issue) => html`<div>${issue.name}: ${issue.reason}</div>`,
            )}
          </div>`
        : undefined,
    })}${rows.length
      ? html`<div
          class="input-issues"
          role="group"
          aria-label="Unusable inputs"
        >
          ${rows.map((issue) =>
            navigationRow({
              label: issue.name,
              secondary: issue.reason,
              icon: "mdi:alert-circle-outline",
              tone: "warning",
              hasPopup: false,
              onClick: () => this.more(issue.entity_id),
            }),
          )}
        </div>`
      : nothing}`;
  }
  /** Lit with the time left while it runs; pressing it then ends the boost. */
  private boostTile(boost: boolean) {
    const pending = ["boost", "cancel_boost"].includes(this.pendingAction);
    const key = boost ? "cancel_boost" : "boost";
    const ending = this.pendingAction === "cancel_boost";
    const length = `${this.attrs.settings?.boost_minutes ?? 15} min`;
    const left = boost ? timeLeft(this.attrs.boost_until) : "";
    const label = pending
      ? ending
        ? "Ending boost…"
        : "Starting boost…"
      : boost
        ? `End boost · ${left}, until ${when(this.hass, this.attrs.boost_until)}`
        : `Boost · ${length}`;
    return actionTile({
      id: "boost",
      label: "Boost",
      icon: "mdi:fan-plus",
      tone: "active",
      on: boost,
      state: left || length,
      pending,
      pendingLabel: ending ? "Ending…" : "Starting…",
      disabled: this.busy || !this.entity(key, "button"),
      ariaLabel: label,
      title: label,
      onClick: () => this.act(key, "button", "press"),
    });
  }
  private details(setting: number | null, speed: number | null) {
    const a = this.attrs;
    const words = (state: unknown) =>
      typeof state === "string" ? humanizeState(state) : state;
    return html`<section class="family-surface family-group">
        <div class="family-facts">
          ${this.fact("Native profile", words(a.profile))}
          ${this.fact("Heat recovery", words(a.cell_state))}
          ${this.fact(
            "Sauna",
            a.sauna_active === true
              ? "Active"
              : a.sauna_active === false
                ? "Inactive"
                : UNAVAILABLE_TEXT,
            "",
            a.entities?.sauna_active,
          )}
          ${this.fact(
            "Fan speed setting",
            setting,
            "%",
            a.bindings?.fan_entity,
          )}
          ${this.fact(
            "Unit-reported speed",
            speed,
            "%",
            a.bindings?.actual_speed_entity,
          )}
          ${a.boost_until
            ? this.fact("Boost ends", when(this.hass, a.boost_until))
            : nothing}
          ${this.fact(
            "Filter service",
            this.filterService(),
            "",
            a.bindings?.filter_entity,
          )}
        </div>
      </section>
      <p class="family-hint">
        Vallox may increase actual speed using its own sensors. Defrost, fan
        balance and heater protections remain under native control.
      </p>
      ${disclosure({
        label: "Recent decisions",
        icon: UI_ICONS.history,
        expanded: this.decisionsOpen,
        onToggle: () => (this.decisionsOpen = !this.decisionsOpen),
        content: a.events?.length
          ? [...a.events]
              .reverse()
              .map(
                (e: any) =>
                  html`<div class="event">
                    <time>${when(this.hass, e.time)}</time
                    ><span>${e.message}</span>
                  </div>`,
              )
          : asyncState({ state: "empty", message: "No decisions yet" }),
      })}`;
  }
  protected render() {
    const s = this.state,
      a = this.attrs;
    if (!s || a.controller !== "vallox_autopilot")
      return html`<ha-card
        >${notice({
          message: "Select an available Vallox Autopilot status sensor.",
          tone: "warning",
        })}</ha-card
      >`;
    const automation = this.entity("automation", "switch"),
      enabled = automation && this.hass?.states[automation]?.state === "on";
    const fan = this.hass?.states[a.bindings?.fan_entity];
    const percentage = fan?.attributes.percentage;
    const setting =
      fan?.state === "off"
        ? 0
        : fan?.state === "on"
          ? validNumber(percentage, 0, 100)
          : null;
    const reported = this.hass?.states[a.bindings?.actual_speed_entity];
    const raw = reported
      ? reported.state.trim() !== "" &&
        !["unknown", "unavailable"].includes(reported.state)
        ? Number(reported.state)
        : null
      : a.actual_speed;
    const speed =
      !a.actual_speed_stale &&
      !["unknown", "unavailable"].includes(s.state) &&
      typeof raw === "number" &&
      Number.isFinite(raw) &&
      raw >= 0 &&
      raw <= 100
        ? raw
        : null;
    const available = !["unknown", "unavailable"].includes(s.state);
    const supply = available ? validNumber(a.supply_fan_rpm) : null,
      extract = available ? validNumber(a.extract_fan_rpm) : null;
    const heater =
      available && typeof a.post_heater_active === "boolean"
        ? a.post_heater_active
        : null;
    const rpmBindings = !!(
      a.bindings?.supply_fan_speed_entity ||
      a.bindings?.extract_fan_speed_entity
    );
    const moving =
      (a.bindings?.supply_fan_speed_entity && supply !== null && supply > 0) ||
      (a.bindings?.extract_fan_speed_entity && extract !== null && extract > 0);
    const airflow =
      available &&
      speed !== null &&
      speed > 0 &&
      (rpmBindings ? !!moving : fan?.state === "on");
    // Decorative rate follows the native operating percentage, not literal RPM.
    // When RPM sensors are mapped, measured movement must also be confirmed.
    const airflowDuration = airflow
      ? 120 / Math.max(1, Math.min(100, speed!))
      : 12;
    // Without the fan's setting nothing is known to be at work, whatever automation or a boost asks for.
    const boost = !!a.boost_until,
      lit = available && setting !== null && (!!enabled || boost);
    return html`<ha-card
        ><div class="root">
          <header class="family-header">
            <span class=${`family-brand ${airflow ? "on" : ""}`}
              >${icon("mdi:air-filter")}</span
            >
            <div class="identity family-identity">
              <h1 class="family-title">
                ${this.config?.name ?? "Ventilation"}
              </h1>
              <div class="subtitle family-subtitle" id="home-mode">
                ${a.home === true
                  ? "At home"
                  : a.home === false
                    ? "Away"
                    : "Occupancy unknown"}${a.winter ? " · Winter" : ""}
              </div>
              <button
                class="mode"
                aria-label="Home/Away mode"
                aria-describedby="home-mode"
                title="Home/Away mode"
                @click=${() =>
                  this.more(a.bindings?.home_entity || a.entities?.home_mode)}
              ></button>
            </div>
            <button
              class="icon-button family-icon-button"
              aria-label="Settings"
              title="Settings"
              aria-haspopup="dialog"
              @click=${(event: MouseEvent) =>
                this.show("settings", event.currentTarget as HTMLElement)}
            >
              ${icon(UI_ICONS.settings)}
            </button>
          </header>
          <div class="family-tile-wrap">
            ${tileGlow(buildGlow(GLOW_COLORS.active, "static", lit))}
            <section class=${`family-surface hero ${lit ? "on" : ""}`}>
              <div class="hero-reading">
                <span
                  class=${`airflow family-device-disc large ${setting === null ? "unavailable" : airflow ? "on flowing" : ""}`}
                  data-device-tone="active"
                  style=${`--airflow-duration:${airflowDuration.toFixed(1)}s`}
                  aria-hidden="true"
                  >${icon(
                    setting === null ? "mdi:alert-circle-outline" : "mdi:fan",
                  )}</span
                >
                ${mainReading({
                  label: "Fan setting",
                  value:
                    setting === null ? undefined : value(this.hass, setting),
                  unit: "%",
                })}
              </div>
              ${levelMeter({
                value: setting,
                label: "Fan setting",
                className: "speed-meter",
              })}
              ${this.fanTelemetry(supply, extract, heater)}
              ${a.hold_until
                ? html`<div class="hero-actions">
                    ${actionPill({
                      label: "Resume auto",
                      icon: "mdi:play",
                      disabled: this.busy,
                      pending: this.pendingAction === "resume",
                      pendingLabel: "Resuming…",
                      onClick: () => this.act("resume", "button", "press"),
                    })}
                  </div>`
                : nothing}
            </section>
          </div>
          ${a.sauna_inhibited
            ? a.sauna_active === true
              ? notice({
                  message: `Controller humidity boost paused for sauna.${
                    a.sauna_limit_lifted
                      ? " Speed limit lifted while CO₂ is high."
                      : validNumber(a.sauna_speed_limit) !== null
                        ? ` Automatic speed limited to ${value(this.hass, a.sauna_speed_limit, "%")}.`
                        : ""
                  }`,
                  tone: "accent",
                  icon: "mdi:heat-wave",
                })
              : notice({
                  message:
                    "Sauna status unavailable; controller humidity boost paused.",
                  tone: "warning",
                  icon: "mdi:heat-wave",
                })
            : nothing}
          ${a.degraded ? this.fallback() : nothing}
          ${a.notice
            ? notice({ message: a.notice, icon: "mdi:information-outline" })
            : nothing}
          ${this.error || a.error
            ? notice({ message: this.error || a.error, tone: "error" })
            : nothing}
          ${this.overview()}
          <div
            class="family-tile-grid"
            role="group"
            aria-label="Boost, history and details"
          >
            ${this.boostTile(boost)}${(
              [
                ["history", UI_ICONS.history, "History"],
                ["details", UI_ICONS.details, "Details"],
              ] as const
            ).map(([id, icon, label]) =>
              navigationTile({
                id,
                icon,
                label,
                onClick: (event) =>
                  this.show(id, event.currentTarget as HTMLElement),
              }),
            )}
          </div>
        </div></ha-card
      >${this.dialog(setting, speed)}`;
  }
}
customElements.define("vallox-autopilot-card", ValloxAutopilotCard);
class Editor extends LitElement {
  static styles = [
    familyStyles,
    css`
      :host {
        display: block;
        color: var(--primary-text-color);
      }
      label {
        display: grid;
        gap: 6px;
        font-size: 13px;
      }
      select {
        font: inherit;
        font-size: 16px;
        color: inherit;
        width: 100%;
        min-height: 44px;
        padding: 8px;
        border: 1px solid var(--divider-color);
        border-radius: 12px;
        background: var(--family-surface);
      }
      select:focus-visible {
        outline: 3px solid var(--primary-color);
        outline-offset: 3px;
      }
    `,
  ];
  static properties = { hass: { attribute: false }, config: { state: true } };
  hass?: Hass;
  config: any = {};
  setConfig(c: any) {
    this.config = c;
  }
  protected render() {
    return html`<label
      >Status sensor
      <select
        @change=${(e: Event) => {
          this.config = {
            ...this.config,
            entity: (e.target as HTMLSelectElement).value,
          };
          this.dispatchEvent(
            new CustomEvent("config-changed", {
              detail: { config: this.config },
              bubbles: true,
              composed: true,
            }),
          );
        }}
      >
        ${Object.keys(this.hass?.states ?? {})
          .filter(
            (id) =>
              this.hass!.states[id].attributes.controller ===
              "vallox_autopilot",
          )
          .map(
            (id) =>
              html`<option value=${id} ?selected=${id === this.config.entity}>
                ${id}
              </option>`,
          )}
      </select></label
    >`;
  }
}
customElements.define("vallox-autopilot-card-editor", Editor);
(window as any).customCards = (window as any).customCards ?? [];
(window as any).customCards.push({
  type: "vallox-autopilot-card",
  name: "Vallox Autopilot",
  description: "Humidity, CO₂ and balanced ventilation control",
  preview: true,
});
