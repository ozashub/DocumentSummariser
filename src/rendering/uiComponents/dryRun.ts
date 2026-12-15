import { DryRunComponent } from '../componentTypes.ts';
import { InlineText } from '../inlineText.ts';
import { escapeHtml } from '../escapeHtml.ts';
import { renderHints } from './hints.ts';

export function renderDryRun(component: DryRunComponent): string {
  return `
    <div class="task">
      <p class="check-kind">Try it</p>
      <h3>${escapeHtml(component.title)}</h3>
      <p>${InlineText.render(component.scenario)}</p>
      <p class="check-prompt">${InlineText.render(component.task)}</p>
      ${renderHints(component.hints)}
      <details class="reveal">
        <summary>Show worked solution</summary>
        <div class="reveal-body">
          <p class="steps">${InlineText.render(component.solution)}</p>
          <p><strong>Why this works:</strong> ${InlineText.render(component.reasoning)}</p>
        </div>
      </details>
    </div>`;
}
