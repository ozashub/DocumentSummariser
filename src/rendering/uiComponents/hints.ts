import { escapeHtml } from '../escapeHtml.ts';

export function renderHints(hints: string[]): string {
  return hints.reduceRight(
    (inner, hint, index) => `
      <details class="hint">
        <summary>${index === 0 ? 'Show a hint' : 'Show another hint'}</summary>
        <p>${escapeHtml(hint)}</p>
        ${inner}
      </details>`,
    '',
  );
}
