import { CalloutComponent } from '../componentTypes.ts';
import { escapeHtml } from '../escapeHTML.ts';

export function renderCallout(component: CalloutComponent): string {
  return `
    <aside class="component callout callout-${component.variant}">
      <span class="callout-title">${component.variant.replace('_', ' ')}</span>
      <strong>${escapeHtml(component.title)}</strong>
      <p>${escapeHtml(component.content)}</p>
    </aside>
  `;
}
