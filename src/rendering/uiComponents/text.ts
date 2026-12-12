import { TextComponent } from '../componentTypes.ts';
import { escapeHtml } from '../escapeHtml.ts';

export function renderText(component: TextComponent): string {
  const paragraphs = component.content
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter((paragraph) => paragraph.length > 0)
    .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
    .join('');

  return `<div class="text">${paragraphs}</div>`;
}
