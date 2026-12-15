import { TextComponent } from '../componentTypes.ts';
import { InlineText } from '../inlineText.ts';
import { escapeHtml } from '../escapeHtml.ts';

export function renderText(component: TextComponent): string {
  const paragraphs = component.content
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter((paragraph) => paragraph.length > 0)
    .map((paragraph) => `<p>${InlineText.render(paragraph)}</p>`)
    .join('');

  return `<div class="text">${paragraphs}</div>`;
}
