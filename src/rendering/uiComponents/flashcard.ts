import { FlashcardComponent } from '../componentTypes.ts';
import { InlineText } from '../inlineText.ts';
import { escapeHtml } from '../escapeHtml.ts';

export function renderFlashcard(component: FlashcardComponent): string {
  return `
    <details class="flashcard">
      <summary>
        <span class="flashcard-front">${escapeHtml(component.front)}</span>
        <span class="flashcard-turn">Turn over</span>
      </summary>
      <div class="flashcard-back">
        <p class="answer">${InlineText.render(component.back)}</p>
        <p>${InlineText.render(component.explanation)}</p>
      </div>
    </details>`;
}
