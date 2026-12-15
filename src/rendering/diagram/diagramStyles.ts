// Colours come from the guide's own variables, so diagrams follow light and dark mode.
export const diagramStyles = `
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

.vn rect { fill: var(--bg); stroke: var(--line); stroke-width: 2; transition: fill 0.15s, stroke 0.15s; }
.vn-badge { fill: var(--accent); }
.vn-num { fill: var(--bg) !important; font-size: 13px !important; font-weight: 700; }
.vn-dot { fill: var(--accent); stroke: var(--surface); stroke-width: 3; }
.ve path { fill: none; stroke: var(--ink-soft); stroke-width: 2; transition: stroke 0.15s; }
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

.is-live .vn { cursor: pointer; }
.is-live .vn:hover rect { stroke: var(--accent); }
.is-live .vn:focus-visible { outline: none; }
.is-live .vn:focus-visible rect { stroke: var(--accent); stroke-width: 4; }
.is-live .vn:not(.is-seen):not(.is-active) rect { stroke-dasharray: 6 4; }
.vn.is-active rect { fill: var(--accent-soft); stroke: var(--accent); stroke-width: 3; }
.ve.is-active path { stroke: var(--accent); stroke-width: 3; }
.ve.is-active .ve-head { fill: var(--accent); }

.vis-hint { color: var(--ink-soft); font-size: 0.95rem; }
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
.vis-controls { display: flex; gap: 0.75rem; }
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
.vis-details { padding-left: 1.3rem; }
.vis-details li + li { margin-top: 0.4rem; }
`;
