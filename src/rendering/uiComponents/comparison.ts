import { ComparisonComponent } from '../componentTypes.ts';
import { escapeHtml } from '../escapeHTML.ts';

export function renderComparison(component: ComparisonComponent): string {
  const rows = component.items
    .map(
      (item) =>
        `<tr><th scope="row">${escapeHtml(item.name)}</th><td>${escapeHtml(item.description)}</td></tr>`,
    )
    .join('');

  return `
    <div class="component comparison">
      <h4>${escapeHtml(component.title)}</h4>
      <table class="comparison-table">
        <thead><tr><th scope="col">Concept</th><th scope="col">What it means</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <p class="takeaway"><strong>Takeaway:</strong> ${escapeHtml(component.takeaway)}</p>
    </div>
  `;
}
