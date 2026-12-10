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
        (sec, index) => `
      <section class="study-section" aria-labelledby="section-${index + 1}">
        <div class="section-heading">
          <span class="section-number" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
          <div>
            <h2 id="section-${index + 1}">${escapeHtml(sec.title)}</h2>
            <p class="purpose">${escapeHtml(sec.purpose)}</p>
          </div>
        </div>
        ${sec.components.map(this.renderComponent).join('\n')}
      </section>
    `,
      )
      .join('\n');

    const finalChallengeHtml = guide.finalChallenge
      ? `<section class="study-section final-challenge"><div class="section-heading"><span class="section-number" aria-hidden="true">!</span><div><h2>Final Challenge</h2><p class="purpose">Use several ideas together in one realistic task.</p></div></div>${renderDryRun(guide.finalChallenge)}</section>`
      : '';

    const glossaryHtml = guide.glossary.length
      ? `<section class="study-section reference-section"><div class="section-heading"><span class="section-number" aria-hidden="true">G</span><div><h2>Glossary</h2><p class="purpose">Quick definitions for the terms used in this guide.</p></div></div><dl class="glossary">${guide.glossary.map((g) => `<div><dt>${escapeHtml(g.term)}</dt><dd>${escapeHtml(g.definition)}</dd></div>`).join('')}</dl></section>`
      : '';

    const revisionHtml = guide.revisionPlan.length
      ? `<section class="study-section reference-section"><div class="section-heading"><span class="section-number" aria-hidden="true">R</span><div><h2>Revision Plan</h2><p class="purpose">Return to the material before it fades.</p></div></div><ol class="revision-list">${guide.revisionPlan.map((r) => `<li><span>${escapeHtml(r.checkpoint)}</span><p>${escapeHtml(r.task)}</p></li>`).join('')}</ol></section>`
      : '';

    const limitationsHtml = guide.sourceLimitations.length
      ? `<section class="study-section reference-section"><div class="section-heading"><span class="section-number" aria-hidden="true">L</span><div><h2>Source Limitations</h2><p class="purpose">What this guide could not confirm from the source.</p></div></div><ul class="plain-list">${guide.sourceLimitations.map((l) => `<li>${escapeHtml(l)}</li>`).join('')}</ul></section>`
      : '';

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(guide.title)}</title>
  <style>
    :root {
      color-scheme: dark;
      --canvas: #0b1016;
      --panel: #141b23;
      --panel-strong: #1a2430;
      --line: #354453;
      --text: #e5edf5;
      --muted: #a9bbcb;
      --accent: #62d9c3;
      --accent-ink: #0b1016;
      --warning: #f2bd68;
      --danger: #ff8f87;
      --radius: 10px;
    }

    * { box-sizing: border-box; }

    html { background: var(--canvas); scroll-behavior: smooth; }

    body {
      margin: 0;
      background: var(--canvas);
      color: var(--text);
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      font-size: clamp(1rem, 0.4vw + 0.9rem, 1.125rem);
      line-height: 1.65;
    }

    body::before {
      content: "";
      position: fixed;
      inset: 0 0 auto;
      height: 3px;
      background: var(--accent);
      z-index: 10;
    }

    h1, h2, h3, h4, h5, p { margin-top: 0; }

    h1, h2, h3, h4, h5 {
      line-height: 1.15;
      text-wrap: balance;
    }

    h1 {
      max-width: 12ch;
      margin-bottom: 0.75rem;
      font-size: clamp(2.4rem, 6vw, 5.25rem);
      letter-spacing: -0.045em;
    }

    h2 {
      margin-bottom: 0.35rem;
      font-size: clamp(1.65rem, 3vw, 2.35rem);
      letter-spacing: -0.025em;
    }

    h3 { font-size: 1.15rem; }

    a { color: var(--accent); }

    :focus-visible {
      outline: 3px solid var(--accent);
      outline-offset: 3px;
      border-radius: 4px;
    }

    .guide-header,
    main {
      width: min(1180px, calc(100% - 2rem));
      margin-inline: auto;
    }

    .guide-header {
      display: grid;
      grid-template-columns: minmax(0, 1.35fr) minmax(18rem, 0.65fr);
      gap: clamp(2rem, 7vw, 6rem);
      align-items: end;
      min-height: 70vh;
      padding-block: clamp(5rem, 12vh, 8rem) clamp(4rem, 9vh, 7rem);
      border-bottom: 1px solid var(--line);
    }

    .subtitle {
      max-width: 36rem;
      color: var(--accent);
      font-size: clamp(1.15rem, 2vw, 1.55rem);
      font-weight: 600;
    }

    .overview {
      max-width: 46rem;
      color: var(--muted);
      font-size: clamp(1.05rem, 1.4vw, 1.25rem);
    }

    .objectives {
      padding: 1.25rem 1.35rem;
      border-left: 3px solid var(--accent);
      background: var(--panel);
      border-radius: 0 var(--radius) var(--radius) 0;
    }

    .objectives h3 { margin-bottom: 0.75rem; }

    .objectives ul,
    .plain-list {
      margin: 0;
      padding-left: 1.25rem;
    }

    .objectives li + li,
    .plain-list li + li { margin-top: 0.65rem; }

    main { padding-block: clamp(3.5rem, 8vw, 7rem); }

    .study-section {
      margin-bottom: clamp(4.5rem, 10vw, 8rem);
      scroll-margin-top: 2rem;
    }

    .section-heading {
      display: grid;
      grid-template-columns: 3.25rem 1fr;
      gap: 1.1rem;
      align-items: start;
      margin-bottom: 1.75rem;
    }

    .section-number {
      display: grid;
      place-items: center;
      width: 3.25rem;
      height: 3.25rem;
      border: 1px solid var(--line);
      border-radius: 50%;
      color: var(--accent);
      font-size: 0.85rem;
      font-weight: 800;
      font-variant-numeric: tabular-nums;
    }

    .purpose {
      max-width: 48rem;
      margin-bottom: 0;
      color: var(--muted);
    }

    .component {
      margin: 1rem 0;
      border: 1px solid var(--line);
      border-radius: var(--radius);
      background: var(--panel);
    }

    .component > :last-child { margin-bottom: 0; }

    .text {
      max-width: 66ch;
      padding: 0.25rem 0;
      border: 0;
      background: transparent;
    }

    .callout {
      padding: 1.25rem 1.35rem;
      border-left-width: 4px;
      border-left-color: var(--accent);
    }

    .callout strong {
      display: block;
      margin-bottom: 0.35rem;
      color: var(--accent);
    }

    .callout-warning,
    .callout-misconception { border-left-color: var(--warning); }

    .callout-warning strong,
    .callout-misconception strong { color: var(--warning); }

    .callout-title {
      font-size: 0.78rem;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }

    .question,
    .dry-run,
    .flashcard,
    .comparison,
    .diagram {
      padding: clamp(1rem, 3vw, 1.75rem);
    }

    .question,
    .dry-run {
      border-top: 3px solid var(--accent);
    }

    .component-label {
      display: inline-block;
      margin-bottom: 0.85rem;
      color: var(--accent);
      font-size: 0.78rem;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }

    .question-prompt,
    .dry-run-task {
      font-size: clamp(1.15rem, 2vw, 1.4rem);
      font-weight: 650;
    }

    details {
      border-top: 1px solid var(--line);
      margin-top: 1rem;
      padding-top: 0.25rem;
    }

    summary {
      min-height: 44px;
      padding: 0.65rem 0.25rem;
      cursor: pointer;
      font-weight: 700;
      list-style-position: inside;
    }

    summary:hover { color: var(--accent); }

    details[open] summary { color: var(--accent); }

    .details-content {
      padding: 0.5rem 0.25rem 0.25rem;
    }

    .details-content p:last-child { margin-bottom: 0; }

    .flashcard summary {
      min-height: 64px;
      padding: 1rem 0.25rem;
    }

    .card-back {
      padding: 0.75rem 0.25rem 0.25rem;
      border-top: 1px solid var(--line);
    }

    .comparison-table {
      width: 100%;
      border-collapse: collapse;
      margin: 1rem 0;
      table-layout: fixed;
    }

    .comparison-table th,
    .comparison-table td {
      padding: 0.75rem;
      border: 1px solid var(--line);
      text-align: left;
      vertical-align: top;
      overflow-wrap: anywhere;
    }

    .comparison-table th {
      background: var(--panel-strong);
      color: var(--accent);
    }

    .takeaway {
      padding-left: 1rem;
      border-left: 3px solid var(--accent);
      color: var(--muted);
    }

    .diagram-flow {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(13rem, 100%), 1fr));
      gap: 0.75rem;
      margin: 1rem 0 0;
      padding: 0;
      list-style: none;
    }

    .diagram-flow li {
      position: relative;
      min-width: 0;
      padding: 1rem;
      border: 1px solid var(--line);
      border-radius: 8px;
      background: var(--panel-strong);
      overflow-wrap: anywhere;
    }

    .diagram-flow li::after {
      content: "↓";
      position: absolute;
      right: 0.75rem;
      bottom: 0.5rem;
      color: var(--accent);
      font-weight: 800;
    }

    .diagram-flow li:last-child::after { content: ""; }

    .connections {
      margin: 1rem 0 0;
      padding-left: 1.25rem;
      color: var(--muted);
    }

    .connections li + li { margin-top: 0.5rem; }

    pre {
      max-width: 100%;
      margin: 0.75rem 0;
      padding: 1rem;
      border: 1px solid var(--line);
      border-radius: 8px;
      background: var(--canvas);
      color: var(--text);
      overflow-x: auto;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }

    .glossary {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.75rem;
    }

    .glossary div {
      padding: 1rem;
      border: 1px solid var(--line);
      border-radius: 8px;
      background: var(--panel);
    }

    .glossary dt {
      margin-bottom: 0.25rem;
      color: var(--accent);
      font-weight: 750;
    }

    .glossary dd { margin: 0; }

    .revision-list {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 0.75rem;
      margin: 0;
      padding: 0;
      list-style: none;
      counter-reset: revision;
    }

    .revision-list li {
      padding: 1.1rem;
      border: 1px solid var(--line);
      border-radius: 8px;
      background: var(--panel);
      counter-increment: revision;
    }

    .revision-list li::before {
      content: counter(revision, decimal-leading-zero);
      display: block;
      margin-bottom: 0.5rem;
      color: var(--accent);
      font-size: 0.78rem;
      font-weight: 800;
    }

    .revision-list span {
      display: block;
      margin-bottom: 0.35rem;
      font-weight: 750;
    }

    .revision-list p { margin-bottom: 0; }

    @media (max-width: 800px) {
      .guide-header {
        grid-template-columns: 1fr;
        gap: 2.5rem;
        align-items: start;
        min-height: auto;
        padding-top: 4.5rem;
      }

      .glossary,
      .revision-list { grid-template-columns: 1fr; }
    }

    @media (max-width: 520px) {
      .guide-header,
      main { width: min(100% - 1.25rem, 1180px); }

      .section-heading {
        grid-template-columns: 2.75rem 1fr;
        gap: 0.75rem;
      }

      .section-number {
        width: 2.75rem;
        height: 2.75rem;
      }

      .component { border-radius: 8px; }

      .comparison-table,
      .comparison-table tbody,
      .comparison-table tr,
      .comparison-table td {
        display: block;
        width: 100%;
      }

      .comparison-table thead {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }

      .comparison-table tr + tr { margin-top: 0.75rem; }

      .comparison-table td:first-child {
        border-bottom: 0;
        color: var(--accent);
        font-weight: 700;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      html { scroll-behavior: auto; }
    }
  </style>
</head>
<body>
  <header class="guide-header">
    <div>
      <h1>${escapeHtml(guide.title)}</h1>
      <p class="subtitle">${escapeHtml(guide.subtitle)}</p>
      <p class="overview">${escapeHtml(guide.overview)}</p>
    </div>
    <aside class="objectives">
      <h3>Learning objectives</h3>
      <ul>${guide.learningObjectives.map((obj) => `<li>${escapeHtml(obj)}</li>`).join('')}</ul>
    </aside>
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
