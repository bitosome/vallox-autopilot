import { css } from "lit";
import {
  familyStyles,
  headerStyles,
  telemetryStyles,
  dialogStyles,
  componentStyles,
  controlStyles,
  tileStyles,
  glowStyles,
} from "@bitosome/ha-card-ui";
export const styles = [
  familyStyles,
  headerStyles,
  telemetryStyles,
  dialogStyles,
  componentStyles,
  controlStyles,
  tileStyles,
  glowStyles,
  css`
    :host {
      color: var(--primary-text-color, #26352f);
      font-family: var(--family-font);
    }
    * {
      box-sizing: border-box;
    }
    ha-card {
      display: block;
      padding: var(--tile-padding-large);
      background: var(--family-surface);
      border: 1px solid var(--divider-color, #0001);
      border-radius: var(--family-radius);
      /* Bound the halo to this dashboard card; inner tile gaps remain open. */
      overflow: clip;
      container-type: inline-size;
    }
    .root {
      isolation: isolate;
      display: grid;
      gap: var(--tile-gap);
    }
    button,
    input,
    select {
      font: inherit;
      color: inherit;
    }
    button {
      cursor: pointer;
      border: 0;
      touch-action: manipulation;
      -webkit-tap-highlight-color: transparent;
    }
    button:disabled {
      opacity: 0.45;
      cursor: default;
    }
    button:focus-visible,
    summary:focus-visible,
    input:focus-visible {
      outline: 3px solid var(--primary-color);
      outline-offset: 3px;
    }
    ha-icon {
      display: inline-flex;
      width: 22px;
      height: 22px;
      --mdc-icon-size: 22px;
      flex: 0 0 22px;
    }
    .identity {
      position: relative;
      min-height: 44px;
    }
    .mode {
      position: absolute;
      inset: 0;
      background: transparent;
      border-radius: 8px;
      padding: 0;
      min-width: 44px;
      min-height: 44px;
    }
    .modal-content,
    .settings-overview {
      display: grid;
      gap: var(--tile-gap);
      min-width: 0;
    }
    .family-dialog-body {
      container-type: inline-size;
    }
    /* A tile that cannot act fades inside its face: a see-through face would show a glow. */
    .family-device-face:disabled {
      opacity: 1;
    }
    .family-device-face:disabled > .family-device-tile {
      opacity: 0.45;
    }
    /* The shape of every tile, larger: disc, label, value. */
    .hero {
      /* The fan, its bar and the glow are one colour. */
      --family-level-color: var(--family-active);
      --family-telemetry-on: var(--family-heat-text);
      display: grid;
      gap: 12px;
      padding: 12px;
    }
    .hero.on {
      --secondary-text-color: var(--family-muted-active);
      background: var(--tile-face-active);
    }
    .hero-reading {
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 0;
    }
    .speed-values {
      display: grid;
      gap: 2px;
      min-width: 0;
    }
    .speed-reading {
      display: flex;
      align-items: baseline;
      gap: 3px;
    }
    .speed-reading strong {
      font-size: 40px;
      font-weight: 600;
      line-height: 1;
      letter-spacing: -0.02em;
      font-variant-numeric: tabular-nums;
    }
    .speed-reading strong.missing {
      font-size: 24px;
      line-height: 1.25;
    }
    .speed-reading > span {
      font-size: 19px;
      color: var(--secondary-text-color);
    }
    .speed-caption {
      font-size: 12px;
      line-height: 1.3;
      color: var(--secondary-text-color);
    }
    .hero-actions {
      display: grid;
    }
    /* The word must stay whole in a third of a phone. */
    .hero .family-telemetry-value.family-unavailable {
      font-size: 11px;
      font-weight: 400;
    }
    @container (max-width: 340px) {
      .hero .family-telemetry-value.family-unavailable {
        font-size: 10px;
      }
    }
    /* Decorative flow uses the native MDI fan; it never indicates automation ownership. It is
       filled and turns only with a valid operating reading and, when mapped, measured RPM. The
       glow is separate: it shows that automation or a boost is on. */
    .airflow {
      display: grid;
      place-items: center;
      width: 56px;
      height: 56px;
      flex: none;
      border-radius: 50%;
      background: var(--disc-rest);
      color: var(--secondary-text-color);
      pointer-events: none;
      transition:
        background-color 0.16s ease,
        color 0.16s ease;
    }
    .airflow.flowing {
      background: var(--family-active);
      color: var(--icon-on-fill);
    }
    .airflow ha-icon {
      width: 36px;
      height: 36px;
      --mdc-icon-size: 36px;
    }
    .airflow.flowing ha-icon {
      animation: airflow-spin var(--airflow-duration, 8s) linear infinite;
    }
    @keyframes airflow-spin {
      to {
        transform: rotate(360deg);
      }
    }
    .input-issues {
      display: grid;
      gap: var(--tile-gap);
    }
    .data-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      min-height: 44px;
      gap: 12px;
      font-size: 12px;
      background: transparent;
      text-align: left;
      padding: 7px 0;
      border-bottom: 1px solid
        color-mix(in srgb, var(--primary-text-color) 7%, transparent);
    }
    .data-row:last-child {
      border-bottom: 0;
    }
    .data-row span {
      color: var(--family-muted);
    }
    .data-row b {
      text-align: right;
      font-weight: 550;
      overflow-wrap: anywhere;
      max-width: 62%;
    }
    .hint {
      font-size: 12px;
      color: var(--family-muted);
      line-height: 1.6;
      margin: 0;
    }
    .group {
      padding: 8px 12px;
    }
    /* A native button has a padding of its own; the disc lines up with the rows above. */
    .family-disclosure-toggle {
      padding: 0;
    }
    .settings-fields {
      display: grid;
      gap: var(--tile-gap);
      min-width: 0;
    }
    .setting-field {
      display: grid;
      gap: 12px;
      padding: 10px 12px;
      min-width: 0;
    }
    .setting-input-unit {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .setting-input-unit input {
      width: 76px;
      min-height: 44px;
      font-size: 16px;
      border: 1px solid var(--divider-color, #0002);
      border-radius: 10px;
      padding: 8px 10px;
      background: var(--family-surface);
    }
    .setting-input-unit small {
      /* As wide as "%/min", so the fields of a page line up. */
      min-width: 38px;
      font-size: 12px;
      color: var(--secondary-text-color);
    }
    .event {
      display: flex;
      gap: 12px;
      padding: 12px 0;
      font-size: 12px;
      border-top: 1px solid var(--divider-color, #0001);
      line-height: 1.5;
    }
    .event time {
      color: var(--family-muted);
      flex-shrink: 0;
    }
    @media (prefers-reduced-motion: reduce) {
      *,
      *::before,
      *::after {
        animation: none !important;
        transition: none !important;
      }
    }
  `,
];
