import { ComparisonComponent } from '../componentTypes.ts';
import { InlineText } from '../inlineText.ts';
import { escapeHtml } from '../escapeHtml.ts';

export function renderComparison(component: ComparisonComponent): string {
  const items = component.items
    .map(
      (item) => `
        <div class="compare-item">
          <dt>${escapeHtml(item.name)}</dt>
          <dd>${InlineText.render(item.description)}</dd>
        </div>`,
    )
    .join('');

  return `
    <div class="compare">
      <h3>${escapeHtml(component.title)}</h3>
      <dl class="compare-grid">${items}</dl>
      <p class="takeaway"><strong>The difference:</strong> <span class="mark">${InlineText.render(component.takeaway)}</span></p>
    </div>`;
}
