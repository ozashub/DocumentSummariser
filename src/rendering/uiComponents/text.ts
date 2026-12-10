import { TextComponent } from '../componentTypes.ts';
import { escapeHtml } from '../escapeHTML.ts';

export function renderText(c: TextComponent): string {
  return `<p class="component text">${escapeHtml(c.content)}</p>`;
}
