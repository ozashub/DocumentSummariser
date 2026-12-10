import { DiagramComponent } from '../componentTypes.ts';
import { escapeHtml } from '../escapeHTML.ts';

export function renderDiagram(c: DiagramComponent): string {
  const nodeMap = new Map(c.nodes.map((n) => [n.id, n.label]));

  const nodesHtml = c.nodes
    .map(
      (n) =>
        `<li><strong>${escapeHtml(n.label)}:</strong> ${escapeHtml(n.detail)}</li>`,
    )
    .join('');

  const edgesHtml = c.connections
    .map((edge) => {
      const from = nodeMap.get(edge.from) ?? edge.from;
      const to = nodeMap.get(edge.to) ?? edge.to;
      return `<li>${escapeHtml(from)} &rarr; <em>(${escapeHtml(edge.label)})</em> &rarr; ${escapeHtml(to)}</li>`;
    })
    .join('');

  return `
    <div class="component diagram">
      <h4>${escapeHtml(c.title)} (${c.diagramType})</h4>
      <p>${escapeHtml(c.description)}</p>
      <ul>${nodesHtml}</ul>
      <h5>Flow / Connections</h5>
      <ul>${edgesHtml}</ul>
    </div>
  `;
}
