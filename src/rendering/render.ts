import {
  LearningComponent,
  StudyGuide,
  StudySection,
} from './componentTypes.ts';
import { InlineText } from './inlineText.ts';
import { escapeHtml } from './escapeHtml.ts';
import { guideStyles } from './styles.ts';
import { guideScript } from './guideScript.ts';
import { diagramStyles } from './diagram/diagramStyles.ts';
import { diagramScript } from './diagram/diagramScript.ts';
import { renderText } from './uiComponents/text.ts';
import { renderCallout } from './uiComponents/callout.ts';
import { renderQuestion } from './uiComponents/question.ts';
import { renderFlashcard } from './uiComponents/flashcard.ts';
import { renderDryRun } from './uiComponents/dryRun.ts';
import { renderComparison } from './uiComponents/comparison.ts';
import { DiagramView } from './uiComponents/diagram.ts';
import { inlineStyles } from './inlineStyles.ts';
import { MatchView } from './uiComponents/match.ts';
import { matchScript } from './diagram/matchScript.ts';
import { matchStyles } from './diagram/matchStyles.ts';

export class Render {
  public static readingWPM = 180;
  public static minsPerQuestion = 1;
  public static minsPerDryRun = 2;

  private static renderComponent(component: LearningComponent): string {
    switch (component.type) {
      case 'text':
        return renderText(component);
      case 'callout':
        return renderCallout(component);
      case 'question':
        return renderQuestion(component);
      case 'flashcard':
        return renderFlashcard(component);
      case 'dry_run':
        return renderDryRun(component);
      case 'comparison':
        return renderComparison(component);
      case 'diagram':
        return DiagramView.render(component);
      case 'match':
        return MatchView.render(component);
    }
  }

  private static getText(component: LearningComponent): string[] {
    switch (component.type) {
      case 'text':
        return [component.content];
      case 'callout':
        return [component.title, component.content];
      case 'question':
        return [
          component.prompt,
          component.expectedAnswer,
          component.explanation,
          ...component.hints,
        ];
      case 'flashcard':
        return [component.front, component.back, component.explanation];
      case 'dry_run':
        return [
          component.title,
          component.scenario,
          component.task,
          component.solution,
          component.reasoning,
          ...component.hints,
        ];
      case 'comparison':
        return [
          component.title,
          component.takeaway,
          ...component.items.flatMap((item) => [item.name, item.description]),
        ];
      case 'match':
        return [
          component.title,
          ...component.pairs.flatMap((pair) => [pair.term, pair.meaning]),
        ];
      case 'diagram':
        return [
          component.title,
          component.description,
          ...component.nodes.flatMap((node) => [node.label, node.detail]),
          ...component.connections.map((connection) => connection.label),
        ];
    }
  }

  private static countWords(text: string): number {
    const words = text.split(/\s+/).filter((word) => word.length > 0);
    return words.length;
  }

  private static minutesFor(section: StudySection): number {
    let wordCount = 0;
    let questionCount = 0;
    let dryRunCount = 0;

    for (const component of section.components) {
      for (const text of this.getText(component)) {
        wordCount += this.countWords(text);
      }

      if (component.type === 'question' || component.type === 'match') {
        questionCount++;
      }

      if (component.type === 'dry_run') {
        dryRunCount++;
      }
    }

    const readingMinutes = wordCount / this.readingWPM;
    const practiceMinutes =
      questionCount * this.minsPerQuestion + dryRunCount * this.minsPerDryRun;
    const totalMinutes = Math.round(readingMinutes + practiceMinutes);

    return Math.max(1, totalMinutes);
  }

  private static renderSection(
    section: StudySection,
    index: number,
    total: number,
  ): string {
    const id = `part-${index + 1}`;

    return `
      <section class="part" id="${id}" aria-labelledby="${id}-title">
        <header class="part-head">
          <p class="part-count">Part ${index + 1} of ${total}, about ${this.minutesFor(section)} min</p>
          <h2 id="${id}-title">${escapeHtml(section.title)}</h2>
          <p class="part-goal">${escapeHtml(section.purpose)}</p>
        </header>
        ${section.components.map((c) => this.renderComponent(c)).join('\n')}
        <label class="done">
          <input type="checkbox" data-part="${id}" />
          <span>I understand this part</span>
        </label>
      </section>`;
  }

  private static renderExtras(guide: StudyGuide): {
    html: string;
    nav: string;
  } {
    const parts: Array<{ id: string; name: string; body: string }> = [];

    if (guide.finalChallenge) {
      parts.push({
        id: 'final-challenge',
        name: 'Final challenge',
        body: `<p class="part-goal">Use ideas from several parts in one task.</p>${renderDryRun(guide.finalChallenge)}`,
      });
    }

    if (guide.glossary.length) {
      parts.push({
        id: 'key-words',
        name: 'Key words',
        body: `<dl class="glossary">${guide.glossary
          .map(
            (g) =>
              `<div><dt>${escapeHtml(g.term)}</dt><dd>${InlineText.render(g.definition)}</dd></div>`,
          )
          .join('')}</dl>`,
      });
    }

    if (guide.revisionPlan.length) {
      parts.push({
        id: 'revision',
        name: 'Come back to it',
        body: `<p class="part-goal">Short tasks that help you remember this later.</p><ol class="revision">${guide.revisionPlan
          .map(
            (r) =>
              `<li><p class="revision-when">${escapeHtml(r.checkpoint)}</p><p>${InlineText.render(r.task)}</p></li>`,
          )
          .join('')}</ol>`,
      });
    }

    if (guide.sourceLimitations.length) {
      parts.push({
        id: 'limits',
        name: 'Gaps in the source',
        body: `<p class="part-goal">This guide could not confirm these points. Ask your teacher.</p><ul class="limits">${guide.sourceLimitations
          .map((l) => `<li>${InlineText.render(l)}</li>`)
          .join('')}</ul>`,
      });
    }

    return {
      html: parts
        .map(
          (p) =>
            `<section class="part part-extra" id="${p.id}" aria-labelledby="${p.id}-title"><h2 id="${p.id}-title">${p.name}</h2>${p.body}</section>`,
        )
        .join('\n'),
      nav: parts
        .map(
          (p) => `<li class="rail-extra"><a href="#${p.id}">${p.name}</a></li>`,
        )
        .join(''),
    };
  }

  public static renderStudyGuide(guide: StudyGuide): string {
    const total = guide.sections.length;
    const totalMinutes = guide.sections.reduce(
      (sum, s) => sum + this.minutesFor(s),
      0,
    );
    const sectionsHtml = guide.sections
      .map((s, i) => this.renderSection(s, i, total))
      .join('\n');
    const extras = this.renderExtras(guide);

    const railItems = guide.sections
      .map(
        (s, i) => `
          <li><a href="#part-${i + 1}" data-rail="part-${i + 1}">
            <span class="rail-num" aria-hidden="true">${i + 1}</span>
            <span class="rail-name">${escapeHtml(s.title)}</span>
          </a></li>`,
      )
      .join('');

    return `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(guide.title)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;700&display=swap" />
  <style>${guideStyles}${diagramStyles}${matchStyles}${inlineStyles}</style>
</head>
<body>
  <a class="skip" href="#part-1">Skip to part 1</a>

  <div class="bar">
    <p class="bar-title">${escapeHtml(guide.title)}</p>
    <p class="bar-count"><span data-done-count>0</span> of ${total} parts done</p>
    <div class="bar-track" aria-hidden="true"><div class="bar-fill"></div></div>
  </div>

  <div class="layout">
    <nav class="rail" aria-label="Parts of this guide">
      <ol>${railItems}${extras.nav}</ol>
    </nav>

    <main>
      <header class="intro">
        <h1>${escapeHtml(guide.title)}</h1>
        <p class="subtitle">${escapeHtml(guide.subtitle)}</p>
        <p class="intro-time">About ${totalMinutes} minutes. ${total} short parts, each with a quick check.</p>

        <div class="short-version">
          <h2>The short version</h2>
          <p>${InlineText.render(guide.overview)}</p>
        </div>

        <h2 class="goals-title">At the end, you can</h2>
        <ul class="goals">${guide.learningObjectives.map((o) => `<li>${InlineText.render(o)}</li>`).join('')}</ul>

        <p class="how">Answer each check in your head before you open the answer. Then tick the part off.</p>
        <a class="start" href="#part-1">Start part 1</a>
      </header>

      ${sectionsHtml}
      ${extras.html}
    </main>
  </div>

  <script>${guideScript}${diagramScript}${matchScript}</script>
</body>
</html>`;
  }
}
