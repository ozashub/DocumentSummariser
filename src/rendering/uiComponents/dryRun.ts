import { DryRunComponent } from '../componentTypes.ts';
import { escapeHtml } from '../escapeHTML.ts';

export function renderDryRun(component: DryRunComponent): string {
  const hintsHtml = component.hints.length
    ? `<details><summary>Hints (${component.hints.length})</summary><div class="details-content"><ul>${component.hints.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul></div></details>`
    : '';

  return `
    <div class="component dry-run">
      <span class="component-label">Dry run</span>
      <h4>${escapeHtml(component.title)}</h4>
      <p><strong>Scenario:</strong> ${escapeHtml(component.scenario)}</p>
      <p class="dry-run-task"><strong>Task:</strong> ${escapeHtml(component.task)}</p>
      ${hintsHtml}
      <details>
        <summary>Reveal solution</summary>
        <div class="details-content">
          <pre>${escapeHtml(component.solution)}</pre>
          <p><strong>Why this works:</strong> ${escapeHtml(component.reasoning)}</p>
        </div>
      </details>
    </div>
  `;
}
