import { CalloutComponent } from '../componentTypes.ts';
import { escapeHtml } from '../escapeHTML.ts';

export function renderCallout(c: CalloutComponent): string {
  return `
    <aside class="component callout callout-${c.variant}">
      <strong>[${c.variant.toUpperCase()}] ${escapeHtml(c.title)}</strong>
      <p>${escapeHtml(c.content)}</p>
    </aside>
  `;
}
