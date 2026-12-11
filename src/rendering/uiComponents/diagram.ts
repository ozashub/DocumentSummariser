import { DiagramComponent } from '../componentTypes.ts';
import { escapeHtml } from '../escapeHTML.ts';

export function renderDiagram(component: DiagramComponent): string {
  const nodeMap = new Map(component.nodes.map((n) => [n.id, n.label]));

  const nodesHtml = component.nodes
    .map(
      (n) =>
        `<li><strong>${escapeHtml(n.label)}</strong><br>${escapeHtml(n.detail)}</li>`,
    )
    .join('');

  const edgesHtml = component.connections
    .map((edge) => {
      const from = nodeMap.get(edge.from) ?? edge.from;
      const to = nodeMap.get(edge.to) ?? edge.to;
      return `<li>${escapeHtml(from)} to ${escapeHtml(to)}: ${escapeHtml(edge.label)}</li>`;
    })
    .join('');

  return `
    <div class="component diagram">
      <h4>${escapeHtml(component.title)} (${component.diagramType})</h4>
      <p>${escapeHtml(component.description)}</p>
      <ol class="diagram-flow">${nodesHtml}</ol>
      <h5>Connections</h5>
      <ul class="connections">${edgesHtml}</ul>
    </div>
  `;
}
