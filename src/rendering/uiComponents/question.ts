import { QuestionComponent } from '../componentTypes.ts';
import { InlineText } from '../inlineText.ts';
import { escapeHtml } from '../escapeHtml.ts';
import { renderHints } from './hints.ts';

const modeNames: Record<QuestionComponent['mode'], string> = {
  recall: 'Remember',
  explain: 'Explain',
  predict: 'Predict',
  apply: 'Use it',
  diagnose: 'Find the problem',
  compare: 'Compare',
  spot_error: 'Spot the mistake',
};

export function renderQuestion(component: QuestionComponent): string {
  return `
    <div class="check">
      <p class="check-kind">Check: ${modeNames[component.mode]}</p>
      <p class="check-prompt">${InlineText.render(component.prompt)}</p>
      ${renderHints(component.hints)}
      <details class="reveal">
        <summary>Show answer</summary>
        <div class="reveal-body">
          <p class="answer">${InlineText.render(component.expectedAnswer)}</p>
          <p>${InlineText.render(component.explanation)}</p>
        </div>
      </details>
    </div>`;
}
