import { QuestionComponent } from '../componentTypes.ts';
import { escapeHtml } from '../escapeHTML.ts';

export function renderQuestion(c: QuestionComponent): string {
  const hintsHtml = c.hints.length
    ? `<details><summary>Hints (${c.hints.length})</summary><div class="details-content"><ul>${c.hints.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul></div></details>`
    : '';

  return `
    <div class="component question">
      <span class="component-label">${c.mode.replace('_', ' ')}</span>
      <p class="question-prompt">${escapeHtml(c.prompt)}</p>
      ${hintsHtml}
      <details>
        <summary>Reveal answer</summary>
        <div class="details-content">
          <p><strong>Answer:</strong> ${escapeHtml(c.expectedAnswer)}</p>
          <p><strong>Why:</strong> ${escapeHtml(c.explanation)}</p>
        </div>
      </details>
    </div>
  `;
}
