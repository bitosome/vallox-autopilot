import { LitElement, html, css, nothing } from "lit";
import { asyncState, segmentedControl, togglePill } from "@bitosome/ha-card-ui";
import { styles } from "./styles";

type HistoryCard = HTMLElement & { hass?: any };
type Series = { entity: string; name: string };
export class VentilationHistory extends LitElement {
  static properties = {
    hass: { attribute: false },
    readings: { attribute: false },
    selected: { state: true },
    hours: { state: true },
    chart: { state: true },
    error: { state: true },
    empty: { state: true },
    loading: { state: true },
  };
  hass: any;
  readings: any = {};
  selected = "speed";
  hours = 24;
  chart: HistoryCard | null = null;
  error = "";
  empty = "";
  loading = false;
  private generation = 0;
  private signature = "";
  static styles = [
    styles,
    css`
      :host {
        display: block;
        min-width: 0;
      }
      section {
        display: grid;
        gap: var(--tile-gap);
        min-width: 0;
      }
      .chart:empty {
        display: none;
      }
      .chart {
        min-width: 0;
        --ha-card-border-width: 0;
        --ha-card-box-shadow: none;
      }
    `,
  ];
  private series(): Series[] {
    const a = this.readings,
      e = a.entities ?? {},
      b = a.bindings ?? {};
    const groups: Record<string, [string | undefined, string][]> = {
      speed: [
        [e.fan_setting, "Fan setting"],
        [e.desired_speed, "Controller target"],
        [b.actual_speed_entity, "Unit operating level"],
      ],
      rpm: [
        [b.supply_fan_speed_entity, "Supply fan"],
        [b.extract_fan_speed_entity, "Extract fan"],
      ],
      humidity: [
        [e.home_humidity, "Home"],
        [b.shower_humidity_entity, "Shower"],
      ],
      co2: [[b.co2_entity, "CO₂"]],
      temperature: [
        [b.outdoor_entity, "Outside"],
        [b.supply_entity, "Supply air"],
        [b.extract_entity, "Extract air"],
      ],
    };
    return (groups[this.selected] ?? [])
      .filter(([id]) => id && this.hass?.states[id])
      .map(([id, name]) => ({ entity: id!, name }));
  }
  protected updated() {
    const series = this.series(),
      key = JSON.stringify([this.selected, this.hours, series]);
    if (key !== this.signature) {
      this.signature = key;
      void this.load(series);
    }
    if (this.chart) this.chart.hass = this.hass;
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    this.generation++;
    this.signature = "";
    this.loading = false;
  }
  private async load(series: Series[]) {
    const generation = ++this.generation;
    this.chart = null;
    this.error = "";
    this.empty = "";
    if (!series.length) {
      this.loading = false;
      this.empty = "No configured sensors are available for this graph.";
      return;
    }
    this.loading = true;
    try {
      const load = (window as any).loadCardHelpers;
      if (!load)
        throw Error(
          "Recorded graphs are available in your Home Assistant dashboard.",
        );
      const helpers = await load();
      if (generation !== this.generation || !this.isConnected) return;
      const chart = helpers.createCardElement({
        type: "history-graph",
        hours_to_show: this.hours,
        entities: series,
      });
      chart.hass = this.hass;
      this.chart = chart;
    } catch (e) {
      if (generation === this.generation)
        this.error = e instanceof Error ? e.message : String(e);
    } finally {
      if (generation === this.generation) this.loading = false;
    }
  }
  protected render() {
    return html`<section aria-label="Ventilation history">
      ${segmentedControl({
        label: "History period",
        options: [6, 24, 72].map((value) => ({
          value,
          label: `${value} hours`,
        })),
        value: this.hours,
        onChange: (hours) => (this.hours = hours),
      })}
      <div class="family-tile-grid" role="group" aria-label="Graph">
        ${[
          ["speed", "Setting %"],
          ["rpm", "Fan RPM"],
          ["humidity", "Humidity"],
          ["co2", "CO₂"],
          ["temperature", "Temperature"],
        ].map(([key, label]) =>
          togglePill({
            label,
            pressed: key === this.selected,
            onClick: () => (this.selected = key),
          }),
        )}
      </div>
      <div class="chart">${this.chart}</div>
      ${this.loading
        ? asyncState({ state: "loading", message: "Loading recorded history…" })
        : this.empty
          ? asyncState({ state: "empty", message: this.empty })
          : this.error
            ? asyncState({
                state: "error",
                message: this.error,
                onRetry: () => this.load(this.series()),
              })
            : nothing}
      <p class="family-hint">
        Recorded by Home Assistant. Gaps indicate missing
        readings.${this.selected === "speed"
          ? " Fan setting is the native requested percentage. Controller target is demand; unit operating level is a separate native reading."
          : ""}
      </p>
    </section>`;
  }
}
customElements.define("vallox-ventilation-history", VentilationHistory);
