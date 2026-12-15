import test from 'node:test';
import assert from 'node:assert/strict';
import { DiagramLayout, type Box } from './layout.ts';
import type { DiagramComponent } from '../componentTypes.ts';

type Node = DiagramComponent['nodes'][number];

const nodes = (n: number, extra: Partial<Node> = {}): Node[] =>
  Array.from({ length: n }, (_, i) => ({
    id: `n${i}`,
    label: `Step number ${i}`,
    detail: '',
    shape: 'box',
    icon: 'none',
    tone: 'neutral',
    ...extra,
  }));

const chain = (n: number) =>
  Array.from({ length: n - 1 }, (_, i) => ({
    from: `n${i}`,
    to: `n${i + 1}`,
    label: '',
  }));

const overlaps = (a: Box, b: Box) =>
  a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

test('wrapLabel breaks on words and never loses text', () => {
  const lines = DiagramLayout.wrapLabel(
    'Check the password hash against the store',
    20,
  );
  assert.ok(lines.every((l) => l.length <= 20));
  assert.equal(lines.join(' '), 'Check the password hash against the store');
});

test('a flowchart stacks a chain top to bottom', () => {
  const { boxes } = DiagramLayout.layout('flowchart', nodes(4), chain(4));
  for (let i = 1; i < boxes.length; i++) {
    assert.ok(boxes[i]!.y > boxes[i - 1]!.y + boxes[i - 1]!.h);
  }
});

test('a hierarchy puts children side by side under the parent', () => {
  const links = [
    { from: 'n0', to: 'n1', label: '' },
    { from: 'n0', to: 'n2', label: '' },
  ];
  const { boxes } = DiagramLayout.layout('hierarchy', nodes(3), links);
  assert.equal(boxes[1]!.y, boxes[2]!.y);
  assert.ok(boxes[1]!.y > boxes[0]!.y);
});

for (const shape of ['box', 'circle', 'diamond'] as const) {
  for (const n of [1, 2, 3, 4, 6, 8]) {
    test(`a ring of ${n} ${shape} nodes does not overlap and fits its canvas`, () => {
      const layout = DiagramLayout.layout(
        'cycle',
        nodes(n, { shape, icon: 'lock' }),
        chain(n),
      );
      for (const b of layout.boxes) {
        assert.ok(b.x >= 0 && b.y >= 0);
        assert.ok(b.x + b.w <= layout.width && b.y + b.h <= layout.height);
      }
      for (let i = 0; i < n; i++)
        for (let j = i + 1; j < n; j++)
          assert.ok(!overlaps(layout.boxes[i]!, layout.boxes[j]!));
    });
  }
}

test('an icon makes the box taller and a circle stays round', () => {
  const plain = DiagramLayout.layout('flowchart', nodes(1), []).boxes[0]!;
  const icon = DiagramLayout.layout('flowchart', nodes(1, { icon: 'key' }), [])
    .boxes[0]!;
  const circle = DiagramLayout.layout(
    'flowchart',
    nodes(1, { shape: 'circle' }),
    [],
  ).boxes[0]!;
  assert.equal(icon.h, plain.h + DiagramLayout.ICON_H);
  assert.equal(circle.w, circle.h);
});

test('links to unknown nodes and self links are dropped', () => {
  const links = [
    { from: 'n0', to: 'ghost', label: '' },
    { from: 'n0', to: 'n0', label: '' },
    { from: 'n0', to: 'n1', label: '' },
  ];
  assert.equal(
    DiagramLayout.layout('flowchart', nodes(2), links).edges.length,
    1,
  );
});

test('a cycle in the links still gives a finite layout', () => {
  const links = [...chain(3), { from: 'n2', to: 'n0', label: '' }];
  const { height } = DiagramLayout.layout('flowchart', nodes(3), links);
  assert.ok(Number.isFinite(height) && height > 0);
});

test('a ring edge leaves a circle on its border', () => {
  const { boxes, edges } = DiagramLayout.layout(
    'cycle',
    nodes(4, { shape: 'circle' }),
    chain(4),
  );
  const a = boxes[0]!;
  const [x, y] = edges[0]!.path.slice(1).split(' L')[0]!.split(' ').map(Number);
  const dist = Math.hypot(x! - (a.x + a.w / 2), y! - (a.y + a.h / 2));
  assert.ok(Math.abs(dist - a.w / 2) < 0.01);
});
