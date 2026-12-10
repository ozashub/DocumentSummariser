import { LearningComponent, StudyGuide } from './componentTypes.ts';
import { escapeHtml } from './escapeHTML.ts';
import { renderText } from './uiComponents/text.js';
import { renderCallout } from './uiComponents/callout.js';
import { renderQuestion } from './uiComponents/question.js';
import { renderFlashcard } from './uiComponents/flashcard.js';
import { renderDryRun } from './uiComponents/dryRun.js';
import { renderComparison } from './uiComponents/comparison.js';
import { renderDiagram } from './uiComponents/diagram.js';

export class Render {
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
        return renderDiagram(component);
    }
  }

  public static renderStudyGuide(guide: StudyGuide): string {
    const sectionsHtml = guide.sections
      .map(
        (sec) => `
      <section>
        <h2>${escapeHtml(sec.title)}</h2>
        <p class="purpose">${escapeHtml(sec.purpose)}</p>
        ${sec.components.map(this.renderComponent).join('\n')}
      </section>
    `,
      )
      .join('\n');

    const finalChallengeHtml = guide.finalChallenge
      ? `<section><h2>Final Challenge</h2>${renderDryRun(guide.finalChallenge)}</section>`
      : '';

    const glossaryHtml = guide.glossary.length
      ? `<section><h2>Glossary</h2><dl>${guide.glossary.map((g) => `<dt><strong>${escapeHtml(g.term)}</strong></dt><dd>${escapeHtml(g.definition)}</dd>`).join('')}</dl></section>`
      : '';

    const revisionHtml = guide.revisionPlan.length
      ? `<section><h2>Revision Plan</h2><ul>${guide.revisionPlan.map((r) => `<li><strong>${escapeHtml(r.checkpoint)}:</strong> ${escapeHtml(r.task)}</li>`).join('')}</ul></section>`
      : '';

    const limitationsHtml = guide.sourceLimitations.length
      ? `<section><h2>Source Limitations</h2><ul>${guide.sourceLimitations.map((l) => `<li>${escapeHtml(l)}</li>`).join('')}</ul></section>`
      : '';

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(guide.title)}</title>
  <style>
    body { font-family: system-ui, sans-serif; line-height: 1.6; max-width: 800px; margin: 2rem auto; padding: 0 1rem; color: #1a1a1a; }
    section { margin-bottom: 2.5rem; }
    .component { border: 1px solid #ddd; border-radius: 6px; padding: 1rem; margin: 1rem 0; }
    .text { border: none; padding: 0; }
    .callout { border-left: 4px solid #0066cc; background: #f4f8fc; }
    .callout-warning, .callout-misconception { border-left-color: #d9534f; background: #fdf4f4; }
    .badge { font-size: 0.75rem; text-transform: uppercase; background: #eee; padding: 0.2rem 0.5rem; border-radius: 4px; }
    summary { cursor: pointer; font-weight: 500; }
    table { width: 100%; border-collapse: collapse; margin: 0.5rem 0; }
    td { border: 1px solid #ddd; padding: 0.5rem; vertical-align: top; }
    pre { background: #f4f4f4; padding: 0.75rem; overflow-x: auto; border-radius: 4px; }
  </style>
</head>
<body>
  <header>
    <h1>${escapeHtml(guide.title)}</h1>
    <p><em>${escapeHtml(guide.subtitle)}</em></p>
    <p>${escapeHtml(guide.overview)}</p>
    <h3>Learning Objectives</h3>
    <ul>${guide.learningObjectives.map((obj) => `<li>${escapeHtml(obj)}</li>`).join('')}</ul>
  </header>
  <main>
    ${sectionsHtml}
    ${finalChallengeHtml}
    ${glossaryHtml}
    ${revisionHtml}
    ${limitationsHtml}
  </main>
</body>
</html>`;
  }
}
