// Reading choices follow the British Dyslexia Association style guide:
// dark text on a tinted (not white) background, 1.5+ line spacing, no italics,
// no all-caps, left-aligned text and short lines.
export const guideStyles = `
:root {
  color-scheme: light dark;
  --bg: #e9eff3;
  --surface: #f5f8fa;
  --surface-2: #dbe4eb;
  --ink: #1d2a35;
  --ink-soft: #46586a;
  --line: #c2cfd9;
  --accent: #1f5bb8;
  --accent-soft: #d3e1f6;
  --mark: #fbe07f;
  --mark-ink: #2b2300;
  --warn: #9c420e;
  --warn-soft: #f6e0cf;
  --font: "Atkinson Hyperlegible Next", "Atkinson Hyperlegible", Verdana, "Segoe UI", sans-serif;
  --measure: 40rem;
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg: #141c23;
    --surface: #1b252e;
    --surface-2: #24313c;
    --ink: #d8e1e8;
    --ink-soft: #a2b1be;
    --line: #33424e;
    --accent: #8db5f2;
    --accent-soft: #22344a;
    --mark: #e6cb5c;
    --mark-ink: #221c00;
    --warn: #eea070;
    --warn-soft: #3a291e;
  }
}

* { box-sizing: border-box; }

html { scroll-behavior: smooth; scroll-padding-top: 5rem; }

body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font-family: var(--font);
  font-size: 1.125rem;
  line-height: 1.6;
  letter-spacing: 0.01em;
  word-spacing: 0.06em;
}

p, ul, ol, dl, dd, h1, h2, h3 { margin: 0; }
em, i { font-style: normal; font-weight: 700; }
strong { font-weight: 700; }
a { color: var(--accent); text-underline-offset: 0.2em; }

:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 3px;
  border-radius: 3px;
}

.skip {
  position: absolute;
  left: 1rem;
  top: -4rem;
  z-index: 20;
  padding: 0.5rem 1rem;
  background: var(--surface);
  border-radius: 4px;
}
.skip:focus { top: 1rem; }

/* Top bar: always shows how far the learner has got. */
.bar {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.6rem clamp(1rem, 4vw, 2rem);
  background: var(--bg);
  border-bottom: 1px solid var(--line);
  font-size: 0.95rem;
}
.bar-title {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 700;
}
.bar-count { color: var(--ink-soft); white-space: nowrap; }
.bar-track {
  position: absolute;
  inset: auto 0 -1px;
  height: 3px;
}
.bar-fill {
  height: 100%;
  width: 100%;
  background: var(--accent);
  transform: scaleX(var(--progress, 0));
  transform-origin: left;
  transition: transform 0.3s ease;
}

.layout {
  display: grid;
  grid-template-columns: 15rem minmax(0, var(--measure));
  gap: clamp(2rem, 5vw, 4.5rem);
  justify-content: center;
  padding: 0 clamp(1rem, 4vw, 2rem) 6rem;
}

/* Side rail: the parts in order. */
.rail {
  position: sticky;
  top: 4.5rem;
  align-self: start;
  max-height: calc(100vh - 5.5rem);
  overflow-y: auto;
  padding-top: 3rem;
  font-size: 0.95rem;
  line-height: 1.4;
}
.rail ol { list-style: none; padding: 0; }
.rail li + li { margin-top: 0.15rem; }
.rail a {
  display: flex;
  gap: 0.75rem;
  align-items: flex-start;
  padding: 0.45rem 0.5rem;
  border-radius: 4px;
  color: var(--ink-soft);
  text-decoration: none;
}
.rail a:hover { background: var(--surface-2); color: var(--ink); }
.rail-num {
  flex: none;
  display: grid;
  place-items: center;
  width: 1.6rem;
  height: 1.6rem;
  border: 2px solid var(--line);
  border-radius: 50%;
  font-size: 0.8rem;
  font-weight: 700;
}
.rail a[data-done] { color: var(--ink); }
.rail a[data-done] .rail-num {
  border-color: var(--accent);
  background: var(--accent);
  color: var(--bg);
  font-size: 0;
}
.rail a[data-done] .rail-num::after { content: "\\2713"; font-size: 0.85rem; }
.rail-extra { margin-top: 0.6rem; }
.rail-extra + .rail-extra { margin-top: 0.15rem; }
.rail-extra a { padding-left: 2.85rem; }

main { min-width: 0; }

/* Intro */
.intro { padding: 3rem 0 2rem; }
h1 {
  font-size: clamp(2.1rem, 5vw, 3rem);
  line-height: 1.15;
  letter-spacing: -0.01em;
  text-wrap: balance;
}
.subtitle { margin-top: 0.75rem; font-size: 1.25rem; }
.intro-time { margin-top: 0.75rem; color: var(--ink-soft); }

.short-version {
  margin-top: 2rem;
  padding: 1.25rem 1.5rem;
  background: var(--surface);
  border-left: 6px solid var(--mark);
  border-radius: 0 6px 6px 0;
}
.short-version h2 { font-size: 1.1rem; margin-bottom: 0.4rem; }

.goals-title { margin-top: 2rem; font-size: 1.1rem; }
.goals { margin-top: 0.5rem; padding-left: 1.3rem; }
.goals li + li { margin-top: 0.35rem; }

.how { margin-top: 2rem; color: var(--ink-soft); }
.start {
  display: inline-block;
  margin-top: 1rem;
  padding: 0.7rem 1.3rem;
  background: var(--accent);
  color: var(--bg);
  border-radius: 6px;
  font-weight: 700;
  text-decoration: none;
}
.start:hover { filter: brightness(1.08); }

/* Parts */
.part {
  padding-top: 3.5rem;
  margin-top: 1rem;
  border-top: 1px solid var(--line);
}
.part > * + * { margin-top: 1.25rem; }
.part-count { color: var(--ink-soft); font-size: 0.95rem; }
.part h2 {
  margin-top: 0.25rem;
  font-size: clamp(1.6rem, 3.5vw, 2rem);
  line-height: 1.2;
  text-wrap: balance;
}
.part-goal { margin-top: 0.4rem; color: var(--ink-soft); }
.part-head + * { margin-top: 1.75rem; }

h3 { font-size: 1.2rem; line-height: 1.3; }

.text p + p { margin-top: 1rem; }

/* The highlighter: used only for the one thing to remember. */
.mark,
.callout-key_idea .callout-statement {
  background: var(--mark);
  color: var(--mark-ink);
  padding: 0.05em 0.25em;
  border-radius: 2px;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
}

.callout {
  padding: 1rem 1.25rem;
  border-left: 4px solid var(--accent);
  background: var(--surface);
  border-radius: 0 6px 6px 0;
}
.callout > p + p { margin-top: 0.4rem; }
.callout-title { font-weight: 700; }
.callout-name { color: var(--accent); }
.callout-key_idea { border-left-color: var(--mark); }
.callout-key_idea .callout-name { color: var(--ink); }
.callout-warning,
.callout-misconception { border-left-color: var(--warn); background: var(--warn-soft); }
.callout-warning .callout-name,
.callout-misconception .callout-name { color: var(--warn); }

/* Checks and tasks: the moments where the learner does something. */
.check,
.task {
  padding: 1.25rem 1.5rem;
  background: var(--surface);
  border: 2px solid var(--accent-soft);
  border-radius: 8px;
}
.check > * + *,
.task > * + * { margin-top: 0.75rem; }
.check-kind { color: var(--accent); font-size: 0.95rem; font-weight: 700; }
.check-prompt { font-size: 1.2rem; font-weight: 700; line-height: 1.45; }
.task h3 + p { margin-top: 0.5rem; }

details > summary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 44px;
  cursor: pointer;
  color: var(--accent);
  font-weight: 700;
  list-style: none;
}
details > summary::-webkit-details-marker { display: none; }
details > summary::before {
  content: "+";
  display: grid;
  place-items: center;
  width: 1.4rem;
  height: 1.4rem;
  border: 2px solid currentColor;
  border-radius: 50%;
  font-size: 1rem;
  line-height: 1;
}
details[open] > summary::before { content: "\\2212"; }

.hint > p { margin: 0.25rem 0 0.5rem 1.9rem; }
.hint .hint { margin-left: 1.9rem; }

.reveal { border-top: 1px solid var(--line); padding-top: 0.5rem; }
.reveal-body { padding-top: 0.5rem; }
.reveal-body > * + * { margin-top: 0.6rem; }
.answer { font-weight: 700; }
.steps { white-space: pre-line; }

.flashcard {
  background: var(--surface);
  border: 2px dashed var(--line);
  border-radius: 8px;
}
.flashcard > summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  width: 100%;
  padding: 1.25rem 1.5rem;
  color: var(--ink);
}
.flashcard > summary::before { content: none; }
.flashcard-front { font-size: 1.15rem; font-weight: 700; }
.flashcard-turn { flex: none; color: var(--accent); font-size: 0.95rem; font-weight: 700; }
.flashcard[open] .flashcard-turn { visibility: hidden; }
.flashcard-back { padding: 0 1.5rem 1.25rem; }
.flashcard-back > * + * { margin-top: 0.5rem; }

/* Comparison */
.compare > * + * { margin-top: 1rem; }
.compare-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(15rem, 100%), 1fr));
  gap: 0.75rem;
}
.compare-item {
  padding: 1rem 1.15rem;
  background: var(--surface);
  border-top: 4px solid var(--accent);
  border-radius: 0 0 6px 6px;
}
.compare-item dt { font-weight: 700; margin-bottom: 0.3rem; }
.takeaway { line-height: 1.75; }

/* Diagram */
.diagram > * + * { margin-top: 1rem; }
.flow { list-style: none; padding: 0; counter-reset: step; }
.flow-node {
  position: relative;
  padding: 0 0 1.25rem 2.75rem;
  counter-increment: step;
}
.flow-node::before {
  content: counter(step);
  position: absolute;
  left: 0;
  top: 0;
  display: grid;
  place-items: center;
  width: 1.9rem;
  height: 1.9rem;
  background: var(--accent);
  color: var(--bg);
  border-radius: 50%;
  font-size: 0.9rem;
  font-weight: 700;
}
.flow-node:not(:last-child)::after {
  content: "";
  position: absolute;
  left: calc(0.95rem - 1px);
  top: 2.1rem;
  bottom: 0.2rem;
  width: 2px;
  background: var(--line);
}
.diagram-cycle .flow-node:last-child::after { content: none; }
.flow-label { font-weight: 700; }
.flow-link { margin-top: 0.35rem; color: var(--ink-soft); font-size: 0.95rem; }
.node-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(13rem, 100%), 1fr));
  gap: 0.75rem;
  list-style: none;
  padding: 0;
}
.node-grid .flow-node {
  padding: 1rem;
  background: var(--surface);
  border-radius: 6px;
}
.node-grid .flow-node::before,
.node-grid .flow-node::after { content: none; }
.links-title { font-weight: 700; }
.links { padding-left: 1.3rem; }
.links li + li { margin-top: 0.35rem; }

/* Tick-off */
.done {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: fit-content;
  min-height: 44px;
  margin-top: 2rem;
  padding: 0.5rem 1rem 0.5rem 0.75rem;
  border: 2px solid var(--line);
  border-radius: 6px;
  cursor: pointer;
  font-weight: 700;
}
.done:hover { border-color: var(--accent); }
.done input { width: 1.3rem; height: 1.3rem; margin: 0; accent-color: var(--accent); }
.done:has(input:checked) { border-color: var(--accent); background: var(--accent-soft); }

/* Reference parts */
.part-extra h2 { font-size: 1.5rem; }
.glossary { display: grid; gap: 0.6rem; }
.glossary div { padding: 0.85rem 1.1rem; background: var(--surface); border-radius: 6px; }
.glossary dt { font-weight: 700; }
.revision { padding-left: 1.4rem; }
.revision li + li { margin-top: 0.85rem; }
.revision-when { font-weight: 700; }
.limits { padding-left: 1.3rem; color: var(--ink-soft); }
.limits li + li { margin-top: 0.4rem; }

@media (max-width: 860px) {
  .layout { grid-template-columns: minmax(0, 1fr); gap: 0; }
  .rail { display: none; }
  .intro { padding-top: 1.5rem; }
}

@media (max-width: 520px) {
  body { font-size: 1.0625rem; }
  .bar-title { display: none; }
  .bar { justify-content: flex-end; }
  .check, .task { padding: 1rem 1.1rem; }
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .bar-fill { transition: none; }
}

@media print {
  .bar, .rail, .start, .done, .skip { display: none; }
  .layout { display: block; padding: 0; }
  body { background: #fff; color: #000; }
}
`;
