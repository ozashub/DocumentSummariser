import { FlashcardComponent } from '../componentTypes.ts';
import { escapeHtml } from '../escapeHTML.ts';

export function renderFlashcard(component: FlashcardComponent): string {
  return `
    <details class="component flashcard">
      <summary><span class="component-label">Flashcard</span><br>${escapeHtml(component.front)}</summary>
      <div class="card-back">
        <p><strong>Answer:</strong> ${escapeHtml(component.back)}</p>
        <p>${escapeHtml(component.explanation)}</p>
      </div>
    </details>
  `;
}
