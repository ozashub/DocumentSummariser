import { escapeHtml } from './escapeHtml.ts';

// The AI marks emphasis inside a string: **bold**, ==highlight==, {good|text}, {warn|text}.
// Escaping runs first, so the only tags that can appear are the ones written here.
export class InlineText {
  private static readonly rules: Array<[RegExp, string]> = [
    [/\*\*([^*\n]+?)\*\*/g, '<strong class="em-key">$1</strong>'],
    [/==([^=\n]+?)==/g, '<span class="mark">$1</span>'],
    [/\{(good|warn)\|([^}\n]+?)\}/g, '<span class="em-$1">$2</span>'],
  ];

  public static render(text: string): string {
    let html = escapeHtml(text);

    for (const [pattern, replacement] of this.rules) {
      html = html.replace(pattern, replacement);
    }

    return html;
  }
}
