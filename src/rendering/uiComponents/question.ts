import { QuestionComponent } from '../componentTypes.ts';
import { escapeHtml } from '../escapeHTML.ts';

export function renderQuestion(component: QuestionComponent): string {
  const hintsHtml = component.hints.length
    ? `<details><summary>Hints (${component.hints.length})</summary><div class="details-content"><ul>${component.hints.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul></div></details>`
    : '';

  return `
    <div class="component question">
      <span class="component-label">${component.mode.replace('_', ' ')}</span>
      <p class="question-prompt">${escapeHtml(component.prompt)}</p>
      ${hintsHtml}
      <details>
        <summary>Reveal answer</summary>
        <div class="details-content">
          <p><strong>Answer:</strong> ${escapeHtml(component.expectedAnswer)}</p>
          <p><strong>Why:</strong> ${escapeHtml(component.explanation)}</p>
        </div>
      </details>
    </div>
  `;
}
