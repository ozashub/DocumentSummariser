import { MatchComponent } from '../componentTypes.ts';
import { escapeHtml } from '../escapeHtml.ts';

export class MatchView {
  // The plain list is the no-script version. The script swaps it for the tap-to-match board.
  public static render(component: MatchComponent): string {
    const pairs = component.pairs
      .map(
        (pair) =>
          `<div><dt>${escapeHtml(pair.term)}</dt><dd>${escapeHtml(pair.meaning)}</dd></div>`,
      )
      .join('');

    return `
    <div class="match" data-match>
      <p class="check-kind">Match up</p>
      <h3>${escapeHtml(component.title)}</h3>
      <p class="vis-hint" data-match-hint hidden>Tap a term, then tap its meaning.</p>
      <dl class="glossary match-plain" data-match-plain>${pairs}</dl>
      <div class="match-board" data-match-board hidden>
        <div class="match-col" data-match-left></div>
        <div class="match-col" data-match-right></div>
      </div>
      <p class="vis-msg" data-match-msg aria-live="polite"></p>
    </div>`;
  }
}
