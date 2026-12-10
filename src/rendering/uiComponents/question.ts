import { QuestionComponent } from '../componentTypes.ts';
import { escapeHtml } from '../escapeHTML.ts';

export function renderQuestion(c: QuestionComponent): string {
  const hintsHtml = c.hints.length
    ? `<details><summary>Hints (${c.hints.length})</summary><ul>${c.hints.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul></details>`
    : '';

  return `
    <div class="component question">
      <span class="badge">${c.mode}</span>
      <p><strong>Q:</strong> ${escapeHtml(c.prompt)}</p>
      ${hintsHtml}
      <details>
        <summary>Show Answer</summary>
        <p><strong>Answer:</strong> ${escapeHtml(c.expectedAnswer)}</p>
        <p><em>Explanation:</em> ${escapeHtml(c.explanation)}</p>
      </details>
    </div>
  `;
}
