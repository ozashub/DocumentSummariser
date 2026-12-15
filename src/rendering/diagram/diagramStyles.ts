// Colours come from the guide's own variables, so diagrams follow light and dark mode.
export const diagramStyles = `
:root {
  --good: #1d6b3a;
  --good-soft: #d4ebdb;
}
@media (prefers-color-scheme: dark) {
  :root {
    --good: #7fd09a;
    --good-soft: #1f3a2a;
  }
}

.vis { margin: 1.75rem 0; }
.vis > * + * { margin-top: 1rem; }
.vis figcaption > * + * { margin-top: 0.4rem; }
.vis-frame {
  padding: 1rem 0.5rem;
  background: var(--surface);
  border: 1px solid var(--line);
  border-radius: 8px;
  overflow-x: auto;
}
.vis-svg { display: block; width: 100%; height: auto; margin-inline: auto; }
.vis-svg text { font-family: var(--font); font-size: 15px; fill: var(--ink); }

.vn { outline: none; }
.vn > .vn-shape {
  fill: var(--bg);
  stroke: var(--line);
  stroke-width: 2;
  transition: fill 0.15s, stroke 0.15s;
}
.vn-icon { fill: none; stroke: var(--accent); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.vn-badge { fill: var(--accent); }
.vn-num { fill: var(--bg) !important; font-size: 13px !important; font-weight: 700; }
.vn-dot { fill: var(--accent); stroke: var(--surface); stroke-width: 3; }

.tone-key > .vn-shape { fill: var(--accent-soft); stroke: var(--accent); }
.tone-warn > .vn-shape { fill: var(--warn-soft); stroke: var(--warn); }
.tone-warn .vn-icon { stroke: var(--warn); }
.tone-good > .vn-shape { fill: var(--good-soft); stroke: var(--good); }
.tone-good .vn-icon { stroke: var(--good); }

.ve path { fill: none; stroke: var(--ink-soft); stroke-width: 2; transition: stroke 0.15s, opacity 0.3s; }
.ve-head { fill: var(--ink-soft); }
.vis-svg .ve-label {
  font-size: 13px;
  fill: var(--ink-soft);
  paint-order: stroke;
  stroke: var(--surface);
  stroke-width: 5px;
  stroke-linejoin: round;
}
.diagram-timeline .ve path { stroke: var(--line); stroke-width: 3; }

/* Step-through and order game */
.is-live .vn[role="button"] { cursor: pointer; }
.is-live .vn[role="button"]:hover > .vn-shape { stroke: var(--accent); }
.is-live .vn:focus-visible > .vn-shape { stroke: var(--accent); stroke-width: 4; }
.is-live .vn[role="button"]:not(.is-seen):not(.is-active) > .vn-shape { stroke-dasharray: 6 4; }
.vn.is-active > .vn-shape {
  fill: var(--accent-soft);
  stroke: var(--accent);
  stroke-width: 3;
}
.vn { transform-box: fill-box; transform-origin: center; transition: transform 0.2s; }
.vn.is-active { transform: scale(1.04); }
.ve.is-active path { stroke: var(--accent); stroke-width: 3; }
.ve.is-active .ve-head { fill: var(--accent); }

.vn.is-empty > .vn-shape {
  fill: none;
  stroke-dasharray: 6 4;
}
.vn.is-empty .vn-label, .vn.is-empty .vn-icon { visibility: hidden; }
.ve.is-empty { opacity: 0; }
.vn.is-pop { animation: vis-pop 0.35s; }

.vis-hint { color: var(--ink-soft); font-size: 0.95rem; }
.vis-msg { font-weight: 700; min-height: 1.6em; }
.vis-panel {
  min-height: 5.5rem;
  padding: 1rem 1.15rem;
  background: var(--accent-soft);
  border-left: 4px solid var(--accent);
  border-radius: 0 6px 6px 0;
}
.vis-panel > * + * { margin-top: 0.3rem; }
.vis-step { color: var(--ink-soft); font-size: 0.9rem; }
.vis-name { font-weight: 700; }
.vis-controls, .vis-tray { display: flex; flex-wrap: wrap; gap: 0.75rem; }
.vis-controls button {
  min-height: 2.75rem;
  padding: 0.4rem 1.25rem;
  background: var(--accent);
  color: var(--bg);
  border: 0;
  border-radius: 6px;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}
.vis-controls button:disabled { background: var(--surface-2); color: var(--ink-soft); cursor: default; }
.vis-tray button {
  min-height: 2.75rem;
  padding: 0.4rem 1rem;
  background: var(--bg);
  color: var(--ink);
  border: 2px solid var(--line);
  border-radius: 999px;
  font: inherit;
  cursor: pointer;
}
.vis-tray button:hover { border-color: var(--accent); }
.vis-tray button.is-hint { border-color: var(--accent); background: var(--accent-soft); }
.vis-tray button.is-wrong { animation: vis-shake 0.35s; border-color: var(--warn); }
.vis-details { padding-left: 1.3rem; }
.vis-details li + li { margin-top: 0.4rem; }

@keyframes vis-pop { 0% { transform: scale(0.85); } 60% { transform: scale(1.06); } 100% { transform: scale(1); } }
@keyframes vis-shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
@media (prefers-reduced-motion: reduce) {
  .vn, .vn.is-pop, .vis-tray button.is-wrong, .match-card.is-wrong { animation: none; transition: none; }
  .vn.is-active { transform: none; }
}
`;
