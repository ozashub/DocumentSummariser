import { FlashcardComponent } from '../componentTypes.ts';
import { escapeHtml } from '../escapeHTML.ts';

export function renderFlashcard(c: FlashcardComponent): string {
  return `
    <details class="component flashcard">
      <summary><strong>Flashcard:</strong> ${escapeHtml(c.front)}</summary>
      <div class="card-back">
        <p><strong>Back:</strong> ${escapeHtml(c.back)}</p>
        <p>${escapeHtml(c.explanation)}</p>
      </div>
    </details>
  `;
}
