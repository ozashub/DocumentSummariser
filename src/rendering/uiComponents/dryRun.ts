import { DryRunComponent } from '../componentTypes.ts';
import { escapeHtml } from '../escapeHTML.ts';

export function renderDryRun(c: DryRunComponent): string {
  const hintsHtml = c.hints.length
    ? `<details><summary>Hints</summary><ul>${c.hints.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul></details>`
    : '';

  return `
    <div class="component dry-run">
      <h4>Dry Run: ${escapeHtml(c.title)}</h4>
      <p><strong>Scenario:</strong> ${escapeHtml(c.scenario)}</p>
      <p><strong>Task:</strong> ${escapeHtml(c.task)}</p>
      ${hintsHtml}
      <details>
        <summary>Reveal Solution</summary>
        <pre>${escapeHtml(c.solution)}</pre>
        <p>${escapeHtml(c.reasoning)}</p>
      </details>
    </div>
  `;
}
