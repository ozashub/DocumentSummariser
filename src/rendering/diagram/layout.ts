import type { DiagramComponent } from '../componentTypes.ts';

export type Box = {
  id: string;
  index: number;
  x: number;
  y: number;
  w: number;
  h: number;
  lines: string[];
};

export type Edge = {
  from: string;
  to: string;
  label: string;
  path: string;
  labelX: number;
  labelY: number;
};

export type Layout = {
  kind: 'layered' | 'ring' | 'spine';
  width: number;
  height: number;
  boxes: Box[];
  edges: Edge[];
  spineX: number;
};

type Pt = { x: number; y: number };

export class DiagramLayout {
  public static readonly NODE_W = 190;
  private static readonly LINE_H = 20;
  private static readonly PAD_Y = 12;
  private static readonly GAP_X = 36;
  private static readonly GAP_Y = 68;
  private static readonly MARGIN = 28;
  private static readonly CHARS_PER_LINE = 20;
  private static readonly SPINE_GAP = 40;
  private static readonly SPINE_INSET = 44;

  public static wrapLabel(label: string, max = this.CHARS_PER_LINE): string[] {
    const lines: string[] = [];
    let line = '';

    for (const word of label.split(/\s+/).filter(Boolean)) {
      if (line && line.length + 1 + word.length > max) {
        lines.push(line);
        line = word;
      } else {
        line = line ? `${line} ${word}` : word;
      }
    }

    if (line) lines.push(line);
    return lines.length ? lines : [''];
  }

  private static makeBoxes(nodes: DiagramComponent['nodes']): Box[] {
    return nodes.map((node, index) => {
      const lines = this.wrapLabel(node.label);
      return {
        id: node.id,
        index,
        x: 0,
        y: 0,
        w: this.NODE_W,
        h: lines.length * this.LINE_H + this.PAD_Y * 2,
        lines,
      };
    });
  }

  private static centre(b: Box): Pt {
    return { x: b.x + b.w / 2, y: b.y + b.h / 2 };
  }

  // Where a line from the box centre towards `target` leaves the box border.
  private static borderPoint(b: Box, target: Pt): Pt {
    const c = this.centre(b);
    const dx = target.x - c.x;
    const dy = target.y - c.y;

    if (dx === 0 && dy === 0) return c;

    const scale = Math.min(
      dx === 0 ? Infinity : b.w / 2 / Math.abs(dx),
      dy === 0 ? Infinity : b.h / 2 / Math.abs(dy),
    );

    return { x: c.x + dx * scale, y: c.y + dy * scale };
  }

  private static validLinks(
    boxes: Box[],
    connections: DiagramComponent['connections'],
  ) {
    const ids = new Set(boxes.map((b) => b.id));
    return connections.filter(
      (c) => ids.has(c.from) && ids.has(c.to) && c.from !== c.to,
    );
  }

  private static layerOf(boxes: Box[], links: { from: string; to: string }[]) {
    const layer = new Map(boxes.map((b) => [b.id, 0]));
    const cap = boxes.length - 1;

    // Longest path from the roots; the pass limit stops cycles from growing forever.
    for (let pass = 0; pass < boxes.length; pass++) {
      let changed = false;

      for (const link of links) {
        const next = Math.min(cap, layer.get(link.from)! + 1);
        if (next > layer.get(link.to)!) {
          layer.set(link.to, next);
          changed = true;
        }
      }

      if (!changed) break;
    }

    return layer;
  }

  private static layered(
    boxes: Box[],
    links: DiagramComponent['connections'],
  ): Layout {
    const layer = this.layerOf(boxes, links);
    const rows: Box[][] = [];

    for (const b of boxes) {
      const row = layer.get(b.id)!;
      (rows[row] ??= []).push(b);
    }

    const widest = Math.max(...rows.map((r) => r?.length ?? 0));
    const inner = widest * this.NODE_W + (widest - 1) * this.GAP_X;
    const width = inner + this.MARGIN * 2;
    let y = this.MARGIN;

    for (const row of rows) {
      if (!row) continue;
      const rowW = row.length * this.NODE_W + (row.length - 1) * this.GAP_X;
      const rowH = Math.max(...row.map((b) => b.h));
      let x = (width - rowW) / 2;

      for (const b of row) {
        b.x = x;
        b.y = y + (rowH - b.h) / 2;
        x += this.NODE_W + this.GAP_X;
      }

      y += rowH + this.GAP_Y;
    }

    const byId = new Map(boxes.map((b) => [b.id, b]));
    const edges = links.map((link): Edge => {
      const a = byId.get(link.from)!;
      const b = byId.get(link.to)!;
      const ca = this.centre(a);
      const cb = this.centre(b);
      const forward = layer.get(link.to)! > layer.get(link.from)!;

      if (forward) {
        const s = { x: ca.x, y: a.y + a.h };
        const e = { x: cb.x, y: b.y };
        const bend = (e.y - s.y) / 2;
        return {
          ...link,
          path: `M${s.x} ${s.y} C${s.x} ${s.y + bend} ${e.x} ${e.y - bend} ${e.x} ${e.y}`,
          labelX: (s.x + e.x) / 2,
          labelY: (s.y + e.y) / 2,
        };
      }

      if (layer.get(link.to) === layer.get(link.from)) {
        const rightwards = cb.x > ca.x;
        const s = { x: rightwards ? a.x + a.w : a.x, y: ca.y };
        const e = { x: rightwards ? b.x : b.x + b.w, y: cb.y };
        return {
          ...link,
          path: `M${s.x} ${s.y} L${e.x} ${e.y}`,
          labelX: (s.x + e.x) / 2,
          labelY: (s.y + e.y) / 2 - 10,
        };
      }

      // A link that goes back up loops round the right-hand side.
      const out = Math.max(a.x + a.w, b.x + b.w) + this.MARGIN * 0.7;
      const s = { x: a.x + a.w, y: ca.y };
      const e = { x: b.x + b.w, y: cb.y };
      return {
        ...link,
        path: `M${s.x} ${s.y} C${out} ${s.y} ${out} ${e.y} ${e.x} ${e.y}`,
        labelX: out - 4,
        labelY: (s.y + e.y) / 2,
      };
    });

    return {
      kind: 'layered',
      width,
      height: y - this.GAP_Y + this.MARGIN,
      boxes,
      edges,
      spineX: 0,
    };
  }

  private static ring(
    boxes: Box[],
    links: DiagramComponent['connections'],
  ): Layout {
    const n = boxes.length;
    const radius = Math.max(
      n === 1 ? 0 : 140,
      (n * (this.NODE_W + 30)) / (2 * Math.PI),
    );
    const maxH = Math.max(...boxes.map((b) => b.h));
    const width = radius * 2 + this.NODE_W + this.MARGIN * 2;
    const height = radius * 2 + maxH + this.MARGIN * 2;
    const cx = width / 2;
    const cy = height / 2;

    boxes.forEach((b, i) => {
      const angle = -Math.PI / 2 + (i * 2 * Math.PI) / n;
      b.x = cx + radius * Math.cos(angle) - b.w / 2;
      b.y = cy + radius * Math.sin(angle) - b.h / 2;
    });

    const byId = new Map(boxes.map((b) => [b.id, b]));
    const has = new Set(links.map((l) => `${l.from}>${l.to}`));

    const edges = links.map((link): Edge => {
      const a = byId.get(link.from)!;
      const b = byId.get(link.to)!;
      const ca = this.centre(a);
      const cb = this.centre(b);
      const len = Math.hypot(cb.x - ca.x, cb.y - ca.y) || 1;
      // Two links between the same pair sit side by side instead of overlapping.
      const side = has.has(`${link.to}>${link.from}`) ? 7 : 0;
      const nx = (-(cb.y - ca.y) / len) * side;
      const ny = ((cb.x - ca.x) / len) * side;
      const s = this.borderPoint(a, { x: cb.x + nx, y: cb.y + ny });
      const e = this.borderPoint(b, { x: ca.x + nx, y: ca.y + ny });
      return {
        ...link,
        path: `M${s.x + nx} ${s.y + ny} L${e.x + nx} ${e.y + ny}`,
        labelX: (s.x + e.x) / 2 + nx,
        labelY: (s.y + e.y) / 2 + ny,
      };
    });

    return { kind: 'ring', width, height, boxes, edges, spineX: 0 };
  }

  private static spine(
    boxes: Box[],
    links: DiagramComponent['connections'],
  ): Layout {
    const spineX = this.MARGIN + 8;
    let y = this.MARGIN;

    for (const b of boxes) {
      b.x = this.MARGIN + this.SPINE_INSET;
      b.y = y;
      y += b.h + this.SPINE_GAP;
    }

    const byId = new Map(boxes.map((b) => [b.id, b]));
    const edges = links.map((link): Edge => {
      const a = this.centre(byId.get(link.from)!);
      const b = this.centre(byId.get(link.to)!);
      return {
        ...link,
        path: `M${spineX} ${a.y} L${spineX} ${b.y}`,
        labelX: spineX,
        labelY: (a.y + b.y) / 2,
      };
    });

    return {
      kind: 'spine',
      width: this.MARGIN * 2 + this.SPINE_INSET + this.NODE_W,
      height: y - this.SPINE_GAP + this.MARGIN,
      boxes,
      edges,
      spineX,
    };
  }

  public static layout(
    diagramType: DiagramComponent['diagramType'],
    nodes: DiagramComponent['nodes'],
    connections: DiagramComponent['connections'],
  ): Layout {
    const boxes = this.makeBoxes(nodes);
    const links = this.validLinks(boxes, connections);

    if (diagramType === 'cycle' || diagramType === 'relationship') {
      return this.ring(boxes, links);
    }

    if (diagramType === 'timeline') return this.spine(boxes, links);
    return this.layered(boxes, links);
  }
}
