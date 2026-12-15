import type { DiagramComponent } from '../componentTypes.ts';

type DiagramNode = DiagramComponent['nodes'][number];
type Connection = DiagramComponent['connections'][number];

export type Box = {
  id: string;
  index: number;
  shape: DiagramNode['shape'];
  icon: DiagramNode['icon'];
  tone: DiagramNode['tone'];
  x: number;
  y: number;
  w: number;
  h: number;
  lines: string[];
  iconHeight: number;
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
  public static readonly LINE_H = 20;
  public static readonly ICON_H = 30;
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

  // Circles and diamonds have less room for text, so they wrap sooner and grow taller.
  private static makeBoxes(nodes: DiagramNode[]): Box[] {
    return nodes.map((node, index) => {
      const iconHeight = node.icon === 'none' ? 0 : this.ICON_H;
      const round = node.shape === 'circle' || node.shape === 'diamond';
      const lines = this.wrapLabel(node.label, round ? 12 : undefined);
      const textHeight = lines.length * this.LINE_H + iconHeight;
      let w: number = this.NODE_W;
      let h = textHeight + this.PAD_Y * 2;

      if (node.shape === 'circle') {
        w = h = Math.max(120, textHeight + 40);
      } else if (node.shape === 'diamond') {
        w = 220;
        h = Math.max(110, textHeight + 70);
      }

      return {
        id: node.id,
        index,
        shape: node.shape,
        icon: node.icon,
        tone: node.tone,
        x: 0,
        y: 0,
        w,
        h,
        lines,
        iconHeight,
      };
    });
  }

  private static centre(b: Box): Pt {
    return { x: b.x + b.w / 2, y: b.y + b.h / 2 };
  }

  // Where a line from the box centre towards `target` leaves the shape's border.
  private static borderPoint(b: Box, target: Pt): Pt {
    const c = this.centre(b);
    const dx = target.x - c.x;
    const dy = target.y - c.y;

    if (dx === 0 && dy === 0) return c;

    let scale: number;
    if (b.shape === 'circle') {
      scale = b.w / 2 / Math.hypot(dx, dy);
    } else if (b.shape === 'diamond') {
      scale = 1 / (Math.abs(dx) / (b.w / 2) + Math.abs(dy) / (b.h / 2));
    } else {
      scale = Math.min(
        dx === 0 ? Infinity : b.w / 2 / Math.abs(dx),
        dy === 0 ? Infinity : b.h / 2 / Math.abs(dy),
      );
    }

    return { x: c.x + dx * scale, y: c.y + dy * scale };
  }

  private static validLinks(boxes: Box[], connections: Connection[]) {
    const ids = new Set(boxes.map((b) => b.id));
    return connections.filter(
      (c) => ids.has(c.from) && ids.has(c.to) && c.from !== c.to,
    );
  }

  private static layerOf(boxes: Box[], links: Connection[]) {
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

  private static layered(boxes: Box[], links: Connection[]): Layout {
    const layer = this.layerOf(boxes, links);
    const rows: Box[][] = [];

    for (const b of boxes) {
      const row = layer.get(b.id)!;
      (rows[row] ??= []).push(b);
    }

    const rowWidth = (row: Box[]) =>
      row.reduce((sum, b) => sum + b.w, 0) + (row.length - 1) * this.GAP_X;
    const width =
      Math.max(...rows.map((r) => (r ? rowWidth(r) : 0))) + this.MARGIN * 2;
    let y = this.MARGIN;

    for (const row of rows) {
      if (!row) continue;
      const rowH = Math.max(...row.map((b) => b.h));
      let x = (width - rowWidth(row)) / 2;

      for (const b of row) {
        b.x = x;
        b.y = y + (rowH - b.h) / 2;
        x += b.w + this.GAP_X;
      }

      y += rowH + this.GAP_Y;
    }

    const byId = new Map(boxes.map((b) => [b.id, b]));
    const edges = links.map((link): Edge => {
      const a = byId.get(link.from)!;
      const b = byId.get(link.to)!;
      const ca = this.centre(a);
      const cb = this.centre(b);
      const fromLayer = layer.get(link.from)!;
      const toLayer = layer.get(link.to)!;

      if (toLayer > fromLayer) {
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

      if (toLayer === fromLayer) {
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

  // Grows the ring until no two shapes touch, whatever their sizes.
  private static ringRadius(boxes: Box[]): number {
    const n = boxes.length;
    if (n === 1) return 0;

    const spot = (i: number, radius: number): Pt => {
      const angle = -Math.PI / 2 + (i * 2 * Math.PI) / n;
      return { x: radius * Math.cos(angle), y: radius * Math.sin(angle) };
    };
    const touching = (radius: number) =>
      boxes.some((a, i) =>
        boxes.slice(i + 1).some((b, k) => {
          const pa = spot(i, radius);
          const pb = spot(i + 1 + k, radius);
          return (
            Math.abs(pa.x - pb.x) < (a.w + b.w) / 2 + this.GAP_X / 2 &&
            Math.abs(pa.y - pb.y) < (a.h + b.h) / 2 + this.GAP_X / 2
          );
        }),
      );

    let radius = 140;
    while (touching(radius)) radius *= 1.06;
    return radius;
  }

  private static ring(boxes: Box[], links: Connection[]): Layout {
    const n = boxes.length;
    const maxW = Math.max(...boxes.map((b) => b.w));
    const maxH = Math.max(...boxes.map((b) => b.h));
    const radius = this.ringRadius(boxes);
    const width = radius * 2 + maxW + this.MARGIN * 2;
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

  private static spine(boxes: Box[], links: Connection[]): Layout {
    const spineX = this.MARGIN + 8;
    const maxW = Math.max(...boxes.map((b) => b.w));
    let y = this.MARGIN;

    for (const b of boxes) {
      b.x = this.MARGIN + this.SPINE_INSET + (maxW - b.w) / 2;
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
      width: this.MARGIN * 2 + this.SPINE_INSET + maxW,
      height: y - this.SPINE_GAP + this.MARGIN,
      boxes,
      edges,
      spineX,
    };
  }

  public static layout(
    diagramType: DiagramComponent['diagramType'],
    nodes: DiagramNode[],
    connections: Connection[],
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
