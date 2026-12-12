import { DiagramComponent } from '../componentTypes.ts';
import { escapeHtml } from '../escapeHtml.ts';

type Connection = DiagramComponent['connections'][number];

const ordered: ReadonlySet<DiagramComponent['diagramType']> = new Set([
  'flowchart',
  'timeline',
  'cycle',
]);

export function renderDiagram(component: DiagramComponent): string {
  const { nodes, connections, diagramType } = component;
  const nameOf = (id: string) =>
    escapeHtml(nodes.find((node) => node.id === id)?.label ?? id);
  const shown = new Set<Connection>();

  const nodesHtml = nodes
    .map((node, index) => {
      let linkHtml = '';

      if (ordered.has(diagramType)) {
        const isLast = index === nodes.length - 1;
        const next = isLast && diagramType === 'cycle' ? nodes[0] : nodes[index + 1];
        const link = next
          ? connections.find((c) => c.from === node.id && c.to === next.id)
          : undefined;

        if (next && link) {
          shown.add(link);
          const target = isLast ? ` Then back to ${nameOf(next.id)}.` : '';
          linkHtml = `<p class="flow-link">${escapeHtml(link.label)}${target}</p>`;
        }
      }

      return `
        <li class="flow-node">
          <p class="flow-label">${escapeHtml(node.label)}</p>
          <p>${escapeHtml(node.detail)}</p>
          ${linkHtml}
        </li>`;
    })
    .join('');

  const otherLinks = connections
    .filter((connection) => !shown.has(connection))
    .map(
      (c) =>
        `<li><strong>${nameOf(c.from)}</strong> to <strong>${nameOf(c.to)}</strong>: ${escapeHtml(c.label)}</li>`,
    )
    .join('');

  const listTag = ordered.has(diagramType) ? 'ol' : 'ul';

  return `
    <div class="diagram diagram-${diagramType}">
      <h3>${escapeHtml(component.title)}</h3>
      <p>${escapeHtml(component.description)}</p>
      <${listTag} class="${ordered.has(diagramType) ? 'flow' : 'node-grid'}">${nodesHtml}</${listTag}>
      ${otherLinks ? `<p class="links-title">How they connect</p><ul class="links">${otherLinks}</ul>` : ''}
    </div>`;
}
