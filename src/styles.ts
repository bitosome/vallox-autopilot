import { css } from "lit";
import {
  familyStyles,
  headerStyles,
  telemetryStyles,
  dialogStyles,
  componentStyles,
  controlStyles,
  fieldStyles,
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
  fieldStyles,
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
    button:focus-visible {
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
    /* The shape of every tile, larger: disc, label, value. */
    .hero {
      /* The fan, its bar and the glow are one colour. */
      --family-level-color: var(--family-active);
      display: grid;
      gap: 12px;
      padding: 12px;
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
      font-size: 38px;
      font-weight: 600;
      line-height: 1.05;
      letter-spacing: -0.02em;
      font-variant-numeric: tabular-nums;
    }
    /* A missing reading is said at a calm size, without the look of a number. */
    .speed-reading strong.missing {
      font-size: 18px;
      font-weight: 400;
      line-height: 1.4;
      letter-spacing: normal;
    }
    .speed-reading > span {
      font-size: 18px;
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
    /* The fan turns only with a valid operating reading and, when mapped, measured RPM; it never
       says who is in control. The glow does that: automation or a boost is on. */
    .airflow {
      flex: none;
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
    /* From 1,000 on, the unit is in the short label of the tile. */
    @container family-device-tile (max-width: 135px) {
      .long-value .family-device-value small {
        position: absolute;
        clip-path: inset(50%);
      }
    }
    .setting-field {
      display: grid;
      gap: 8px;
      min-width: 0;
    }
    /* On a phone the field is under the name: the next setting then keeps more distance. */
    @container (max-width: 400px) {
      .settings-fields {
        gap: 16px;
      }
    }
    .setting-input-unit {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .setting-input-unit input {
      width: 76px;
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
      padding: 8px 0;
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
