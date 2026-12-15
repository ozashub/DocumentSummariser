import { DiagramComponent } from '../componentTypes.ts';
import { InlineText } from '../inlineText.ts';
import { escapeHtml } from '../escapeHtml.ts';
import { DiagramIcons } from '../diagram/icons.ts';
import { DiagramLayout, type Box, type Layout } from '../diagram/layout.ts';

export class DiagramView {
  private static count = 0;

  private static readonly numbered: ReadonlySet<
    DiagramComponent['diagramType']
  > = new Set(['flowchart', 'timeline', 'cycle']);

  // The order game needs a sequence, so other shapes of diagram fall back to stepping through.
  private static modeOf(component: DiagramComponent) {
    if (
      component.mode === 'order' &&
      !this.numbered.has(component.diagramType)
    ) {
      return 'steps';
    }

    return component.mode;
  }

  private static renderShape(box: Box): string {
    if (box.shape === 'circle') {
      return `<circle class="vn-shape" cx="${box.x + box.w / 2}" cy="${box.y + box.h / 2}" r="${box.w / 2}"/>`;
    }

    if (box.shape === 'diamond') {
      const { x, y, w, h } = box;
      return `<polygon class="vn-shape" points="${x + w / 2},${y} ${x + w},${y + h / 2} ${x + w / 2},${y + h} ${x},${y + h / 2}"/>`;
    }

    const radius = box.shape === 'pill' ? box.h / 2 : 9;
    return `<rect class="vn-shape" x="${box.x}" y="${box.y}" width="${box.w}" height="${box.h}" rx="${radius}"/>`;
  }

  private static renderBox(
    box: Box,
    layout: Layout,
    component: DiagramComponent,
    mode: string,
  ): string {
    const label = component.nodes[box.index]!.label;
    const centreX = box.x + box.w / 2;
    const contentTop =
      box.y +
      (box.h - box.iconHeight - box.lines.length * DiagramLayout.LINE_H) / 2;
    const lines = box.lines
      .map(
        (line, i) =>
          `<tspan x="${centreX}" y="${contentTop + box.iconHeight + 15 + i * DiagramLayout.LINE_H}">${escapeHtml(line)}</tspan>`,
      )
      .join('');

    let icon = '';
    if (box.icon !== 'none') {
      icon = `<g class="vn-icon" transform="translate(${centreX - 11} ${contentTop}) scale(0.92)">${DiagramIcons.markup(box.icon)}</g>`;
    }

    let badge = '';
    if (this.numbered.has(component.diagramType)) {
      const roundShape = box.shape === 'circle' || box.shape === 'diamond';
      const badgeY = roundShape ? box.y + box.h / 2 : box.y;
      badge = `<circle class="vn-badge" cx="${box.x}" cy="${badgeY}" r="12"/><text class="vn-num" x="${box.x}" y="${badgeY + 5}" text-anchor="middle">${box.index + 1}</text>`;
    }

    let dot = '';
    if (layout.kind === 'spine') {
      dot = `<circle class="vn-dot" cx="${layout.spineX}" cy="${box.y + box.h / 2}" r="7"/>`;
    }

    let attrs = '';
    if (mode === 'steps') {
      attrs = ` role="button" tabindex="0" aria-label="${escapeHtml(label)}. Show details"`;
    }

    return `<g class="vn vn-${box.shape} tone-${box.tone}" data-node="${box.index}"${attrs}>${dot}${this.renderShape(box)}${icon}<text class="vn-label" text-anchor="middle">${lines}</text>${badge}</g>`;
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
    mode: string,
  ): string {
    const boxes = layout.boxes
      .map((box) => this.renderBox(box, layout, component, mode))
      .join('');
    const maxWidth = Math.round(layout.width * 1.3);

    return `<svg class="vis-svg" viewBox="0 0 ${layout.width} ${layout.height}" style="max-width:${maxWidth}px" role="img" aria-labelledby="${markerId}-t ${markerId}-d" xmlns="http://www.w3.org/2000/svg">
      <title id="${markerId}-t">${escapeHtml(component.title)}</title>
      <desc id="${markerId}-d">${escapeHtml(component.description)}</desc>
      <defs><marker id="${markerId}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="ve-head"/></marker></defs>
      ${this.renderEdges(layout, component, markerId)}${boxes}
    </svg>`;
  }

  // Every step is a plain list. The script hides it and shows one step at a time instead.
  private static renderDetails(
    component: DiagramComponent,
    mode: string,
  ): string {
    const items = component.nodes
      .map((node) => {
        const detail = node.detail
          ? `: <span data-detail>${InlineText.render(node.detail)}</span>`
          : '';
        return `<li><strong>${escapeHtml(node.label)}</strong>${detail}</li>`;
      })
      .join('');

    if (mode === 'static') {
      return `<details class="reveal vis-more"><summary>Read the details</summary><ol class="vis-details">${items}</ol></details>`;
    }

    const list = `<ol class="vis-details" data-vis-details>${items}</ol>`;

    if (mode === 'order') {
      return `${list}
      <p class="vis-msg" data-vis-msg aria-live="polite" hidden></p>
      <div class="vis-tray" data-vis-tray hidden></div>`;
    }

    return `${list}
      <div class="vis-panel" data-vis-panel hidden aria-live="polite"></div>
      <div class="vis-controls" data-vis-controls hidden>
        <button type="button" data-vis-prev>Back</button>
        <button type="button" data-vis-next>Start</button>
      </div>`;
  }

  public static render(component: DiagramComponent): string {
    if (component.nodes.length === 0) return '';

    const mode = this.modeOf(component);
    const layout = DiagramLayout.layout(
      component.diagramType,
      component.nodes,
      component.connections,
    );
    const markerId = `arrow-${++this.count}`;
    const hints = {
      static: '',
      steps: 'Tap a box, or use the buttons, to go one step at a time.',
      order: 'Put the steps in order. Tap the step that comes first.',
    };
    const hint = hints[mode];
    const modeAttr = mode === 'static' ? '' : ` data-vis-mode="${mode}"`;

    return `
    <figure class="vis diagram-${component.diagramType}"${modeAttr}>
      <figcaption>
        <h3>${escapeHtml(component.title)}</h3>
        <p>${escapeHtml(component.description)}</p>
        ${hint ? `<p class="vis-hint" data-vis-hint hidden>${hint}</p>` : ''}
      </figcaption>
      <div class="vis-frame">${this.renderSvg(layout, component, markerId, mode)}</div>
      ${this.renderDetails(component, mode)}
    </figure>`;
  }
}
