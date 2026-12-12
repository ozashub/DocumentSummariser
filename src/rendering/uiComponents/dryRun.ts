import { DryRunComponent } from '../componentTypes.ts';
import { escapeHtml } from '../escapeHtml.ts';
import { renderHints } from './hints.ts';

export function renderDryRun(component: DryRunComponent): string {
  return `
    <div class="task">
      <p class="check-kind">Try it</p>
      <h3>${escapeHtml(component.title)}</h3>
      <p>${escapeHtml(component.scenario)}</p>
      <p class="check-prompt">${escapeHtml(component.task)}</p>
      ${renderHints(component.hints)}
      <details class="reveal">
        <summary>Show worked solution</summary>
        <div class="reveal-body">
          <p class="steps">${escapeHtml(component.solution)}</p>
          <p><strong>Why this works:</strong> ${escapeHtml(component.reasoning)}</p>
        </div>
      </details>
    </div>`;
}
