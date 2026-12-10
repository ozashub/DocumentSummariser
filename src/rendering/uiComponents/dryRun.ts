import { DryRunComponent } from '../componentTypes.ts';
import { escapeHtml } from '../escapeHTML.ts';

export function renderDryRun(c: DryRunComponent): string {
  const hintsHtml = c.hints.length
    ? `<details><summary>Hints (${c.hints.length})</summary><div class="details-content"><ul>${c.hints.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul></div></details>`
    : '';

  return `
    <div class="component dry-run">
      <span class="component-label">Dry run</span>
      <h4>${escapeHtml(c.title)}</h4>
      <p><strong>Scenario:</strong> ${escapeHtml(c.scenario)}</p>
      <p class="dry-run-task"><strong>Task:</strong> ${escapeHtml(c.task)}</p>
      ${hintsHtml}
      <details>
        <summary>Reveal solution</summary>
        <div class="details-content">
          <pre>${escapeHtml(c.solution)}</pre>
          <p><strong>Why this works:</strong> ${escapeHtml(c.reasoning)}</p>
        </div>
      </details>
    </div>
  `;
}
