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
    /* From 1,000 on, the unit is in the short label of the tile. The number needs this a little
       longer than other tiles need their short label. */
    @container family-device-tile (max-width: 140px) {
      .long-value .family-device-value small,
      .long-value .family-device-name.full {
        position: absolute;
        clip-path: inset(50%);
      }
      .long-value .family-device-name.short {
        display: -webkit-box;
      }
    }
    .setting-field {
      display: grid;
      gap: 8px;
      min-width: 0;
    }
    /* One width, for a value such as 1200 ppm, so the fields of a page line up. */
    .setting-field .family-unit-field {
      width: 96px;
    }
    /* Under a changed value: the field above it stays where it is. */
    .setting-save {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .setting-save > .family-hint {
      padding: 0;
    }
    .setting-save > .family-action {
      flex: none;
      min-width: 96px;
      justify-content: center;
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
