import { FlashcardComponent } from '../componentTypes.ts';
import { escapeHtml } from '../escapeHTML.ts';

export function renderFlashcard(c: FlashcardComponent): string {
  return `
    <details class="component flashcard">
      <summary><span class="component-label">Flashcard</span><br>${escapeHtml(c.front)}</summary>
      <div class="card-back">
        <p><strong>Answer:</strong> ${escapeHtml(c.back)}</p>
        <p>${escapeHtml(c.explanation)}</p>
      </div>
    </details>
  `;
}
