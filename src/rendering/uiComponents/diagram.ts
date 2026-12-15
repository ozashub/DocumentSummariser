import { DiagramComponent } from '../componentTypes.ts';
import { escapeHtml } from '../escapeHtml.ts';
import { DiagramLayout, type Box, type Layout } from '../diagram/layout.ts';

export class DiagramView {
  private static count = 0;

  private static readonly numbered: ReadonlySet<
    DiagramComponent['diagramType']
  > = new Set(['flowchart', 'timeline', 'cycle']);

  private static renderBox(
    box: Box,
    layout: Layout,
    component: DiagramComponent,
  ): string {
    const label = component.nodes[box.index]!.label;
    const textX = box.x + box.w / 2;
    const firstLineY = box.y + 27;
    const lines = box.lines
      .map(
        (line, i) =>
          `<tspan x="${textX}" y="${firstLineY + i * 20}">${escapeHtml(line)}</tspan>`,
      )
      .join('');

    let badge = '';
    if (this.numbered.has(component.diagramType)) {
      badge = `<circle class="vn-badge" cx="${box.x}" cy="${box.y}" r="12"/><text class="vn-num" x="${box.x}" y="${box.y + 5}" text-anchor="middle">${box.index + 1}</text>`;
    }

    let dot = '';
    if (layout.kind === 'spine') {
      dot = `<circle class="vn-dot" cx="${layout.spineX}" cy="${box.y + box.h / 2}" r="7"/>`;
    }

    let attrs = '';
    if (component.interactive) {
      attrs = ` role="button" tabindex="0" aria-label="${escapeHtml(label)}. Show details"`;
    }

    return `<g class="vn" data-node="${box.index}"${attrs}>${dot}<rect x="${box.x}" y="${box.y}" width="${box.w}" height="${box.h}" rx="9"/><text text-anchor="middle">${lines}</text>${badge}</g>`;
  }

  private static renderEdges(
    layout: Layout,
    component: DiagramComponent,
    markerId: string,
  ): string {
    const indexOf = new Map(component.nodes.map((n, i) => [n.id, i]));
    const arrows = layout.kind !== 'spine';

    return layout.edges
      .map((edge) => {
        const marker = arrows ? ` marker-end="url(#${markerId})"` : '';
        let label = '';
        if (arrows && edge.label) {
          label = `<text class="ve-label" x="${edge.labelX}" y="${edge.labelY + 4}" text-anchor="middle">${escapeHtml(edge.label)}</text>`;
        }

        return `<g class="ve" data-from="${indexOf.get(edge.from)}" data-to="${indexOf.get(edge.to)}"><path d="${edge.path}"${marker}/>${label}</g>`;
      })
      .join('');
  }

  private static renderSvg(
    layout: Layout,
    component: DiagramComponent,
    markerId: string,
  ): string {
    const boxes = layout.boxes
      .map((box) => this.renderBox(box, layout, component))
      .join('');

    return `<svg class="vis-svg" viewBox="0 0 ${layout.width} ${layout.height}" style="max-width:${layout.width}px" role="img" aria-labelledby="${markerId}-t ${markerId}-d" xmlns="http://www.w3.org/2000/svg">
      <title id="${markerId}-t">${escapeHtml(component.title)}</title>
      <desc id="${markerId}-d">${escapeHtml(component.description)}</desc>
      <defs><marker id="${markerId}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="ve-head"/></marker></defs>
      ${this.renderEdges(layout, component, markerId)}${boxes}
    </svg>`;
  }

  // Every step is a plain list. The script hides it and shows one step at a time instead.
  private static renderDetails(component: DiagramComponent): string {
    const items = component.nodes
      .map((node) => {
        const detail = node.detail ? `: ${escapeHtml(node.detail)}` : '';
        return `<li><strong>${escapeHtml(node.label)}</strong>${detail}</li>`;
      })
      .join('');

    if (!component.interactive) {
      return `<details class="reveal vis-more"><summary>Read the details</summary><ol class="vis-details">${items}</ol></details>`;
    }

    return `<ol class="vis-details" data-vis-details>${items}</ol>
      <div class="vis-panel" data-vis-panel hidden aria-live="polite"></div>
      <div class="vis-controls" data-vis-controls hidden>
        <button type="button" data-vis-prev>Back</button>
        <button type="button" data-vis-next>Start</button>
      </div>`;
  }

  public static render(component: DiagramComponent): string {
    if (component.nodes.length === 0) return '';

    const layout = DiagramLayout.layout(
      component.diagramType,
      component.nodes,
      component.connections,
    );
    const markerId = `arrow-${++this.count}`;
    let hint = '';
    if (component.interactive) {
      hint =
        '<p class="vis-hint" data-vis-hint hidden>Tap a box, or use the buttons, to go one step at a time.</p>';
    }

    return `
    <figure class="vis diagram-${component.diagramType}"${component.interactive ? ' data-vis-interactive' : ''}>
      <figcaption>
        <h3>${escapeHtml(component.title)}</h3>
        <p>${escapeHtml(component.description)}</p>
        ${hint}
      </figcaption>
      <div class="vis-frame">${this.renderSvg(layout, component, markerId)}</div>
      ${this.renderDetails(component)}
    </figure>`;
  }
}
