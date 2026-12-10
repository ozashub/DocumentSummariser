import { ComparisonComponent } from '../componentTypes.ts';
import { escapeHtml } from '../escapeHTML.ts';

export function renderComparison(c: ComparisonComponent): string {
  const rows = c.items
    .map(
      (item) =>
        `<tr><td><strong>${escapeHtml(item.name)}</strong></td><td>${escapeHtml(item.description)}</td></tr>`,
    )
    .join('');

  return `
    <div class="component comparison">
      <h4>${escapeHtml(c.title)}</h4>
      <table><tbody>${rows}</tbody></table>
      <p><em>Takeaway:</em> ${escapeHtml(c.takeaway)}</p>
    </div>
  `;
}
