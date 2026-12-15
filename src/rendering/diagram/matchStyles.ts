export const matchStyles = `
.match { margin: 1.75rem 0; padding: 1.15rem; background: var(--surface); border: 1px solid var(--line); border-radius: 8px; }
.match > * + * { margin-top: 0.75rem; }
.match-board { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(15rem, 100%), 1fr)); gap: 0.6rem 1.25rem; }
.match-col { display: grid; gap: 0.6rem; align-content: start; }
.match-card {
  padding: 0.7rem 0.9rem;
  background: var(--bg);
  color: var(--ink);
  border: 2px solid var(--line);
  border-radius: 8px;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: border-color 0.15s, background 0.15s;
}
.match-card:hover:not(:disabled) { border-color: var(--accent); }
.match-card.is-picked { border-color: var(--accent); background: var(--accent-soft); }
.match-card.is-matched { border-color: var(--good); background: var(--good-soft); cursor: default; }
.match-card.is-matched::before { content: "\\2713  "; font-weight: 700; color: var(--good); }
.match-card.is-wrong { animation: vis-shake 0.35s; }
`;
