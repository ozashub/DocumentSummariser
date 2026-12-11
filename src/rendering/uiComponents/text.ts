import { TextComponent } from '../componentTypes.ts';
import { escapeHtml } from '../escapeHTML.ts';

export function renderText(component: TextComponent): string {
  return `<p class="component text">${escapeHtml(component.content)}</p>`;
}
