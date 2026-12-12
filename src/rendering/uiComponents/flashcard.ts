import { FlashcardComponent } from '../componentTypes.ts';
import { escapeHtml } from '../escapeHtml.ts';

export function renderFlashcard(component: FlashcardComponent): string {
  return `
    <details class="flashcard">
      <summary>
        <span class="flashcard-front">${escapeHtml(component.front)}</span>
        <span class="flashcard-turn">Turn over</span>
      </summary>
      <div class="flashcard-back">
        <p class="answer">${escapeHtml(component.back)}</p>
        <p>${escapeHtml(component.explanation)}</p>
      </div>
    </details>`;
}
