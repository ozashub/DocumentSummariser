import { ComparisonComponent } from '../componentTypes.ts';
import { escapeHtml } from '../escapeHTML.ts';

export function renderComparison(c: ComparisonComponent): string {
  const rows = c.items
    .map(
      (item) =>
        `<tr><th scope="row">${escapeHtml(item.name)}</th><td>${escapeHtml(item.description)}</td></tr>`,
    )
    .join('');

  return `
    <div class="component comparison">
      <h4>${escapeHtml(c.title)}</h4>
      <table class="comparison-table">
        <thead><tr><th scope="col">Concept</th><th scope="col">What it means</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <p class="takeaway"><strong>Takeaway:</strong> ${escapeHtml(c.takeaway)}</p>
    </div>
  `;
}
