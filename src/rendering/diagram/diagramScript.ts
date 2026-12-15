// Runs in the browser. Without it every diagram still shows all its steps in a plain list.
export const diagramScript = `
(() => {
  const shuffle = (list) => {
    const out = list.slice();
    do {
      for (let i = out.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [out[i], out[j]] = [out[j], out[i]];
      }
    } while (out.length > 1 && out.every((v, i) => v === list[i]));
    return out;
  };

  const parts = (li) => {
    const label = li.querySelector('strong').textContent;
    return { label, detail: li.textContent.slice(label.length).replace(/^: /, '') };
  };

  const steps = (fig, nodes, edges, items) => {
    const panel = fig.querySelector('[data-vis-panel]');
    const controls = fig.querySelector('[data-vis-controls]');
    const prev = fig.querySelector('[data-vis-prev]');
    const next = fig.querySelector('[data-vis-next]');
    const seen = new Set();
    let current = -1;

    panel.hidden = false;
    controls.hidden = false;
    panel.textContent = 'Press Start, or tap a box.';
    prev.disabled = true;

    const show = (i) => {
      current = i;
      seen.add(i);
      nodes.forEach((n, k) => {
        n.classList.toggle('is-active', k === i);
        n.classList.toggle('is-seen', seen.has(k));
        n.setAttribute('aria-pressed', String(k === i));
      });
      edges.forEach((e) => e.classList.toggle('is-active', Number(e.dataset.from) === i));
      const { label, detail } = parts(items[i]);
      const step = document.createElement('p');
      step.className = 'vis-step';
      step.textContent = 'Step ' + (i + 1) + ' of ' + nodes.length + ', ' + seen.size + ' seen';
      const name = document.createElement('p');
      name.className = 'vis-name';
      name.textContent = label;
      panel.replaceChildren(step, name);
      if (detail) {
        const body = document.createElement('p');
        body.textContent = detail;
        panel.append(body);
      }
      prev.disabled = i === 0;
      next.disabled = i === nodes.length - 1;
      next.textContent = i === nodes.length - 1 ? 'Done' : 'Next step';
    };

    nodes.forEach((n, i) => {
      n.addEventListener('click', () => show(i));
      n.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          show(i);
          return;
        }
        const move = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[ev.key];
        const target = move && nodes[i + move];
        if (target) {
          ev.preventDefault();
          target.focus();
          show(i + move);
        }
      });
    });
    prev.addEventListener('click', () => current > 0 && show(current - 1));
    next.addEventListener('click', () => current < nodes.length - 1 && show(current + 1));
  };

  const order = (fig, nodes, edges, items, list) => {
    const msg = fig.querySelector('[data-vis-msg]');
    const tray = fig.querySelector('[data-vis-tray]');
    let filled = 0;
    let misses = 0;

    msg.hidden = false;
    tray.hidden = false;
    msg.textContent = 'Which step comes first?';
    nodes.forEach((n) => n.classList.add('is-empty'));
    edges.forEach((e) => e.classList.add('is-empty'));

    const buttons = shuffle(nodes.map((_, i) => i)).map((i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = parts(items[i]).label;
      button.addEventListener('click', () => place(i, button));
      return button;
    });
    tray.append(...buttons);

    const place = (i, button) => {
      if (i !== filled) {
        misses++;
        msg.textContent = 'Not yet. Try another step.';
        button.classList.remove('is-wrong');
        void button.offsetWidth;
        button.classList.add('is-wrong');
        if (misses >= 3) buttons.forEach((b) => b.classList.toggle('is-hint', b.textContent === parts(items[filled]).label));
        return;
      }
      misses = 0;
      nodes[i].classList.remove('is-empty');
      nodes[i].classList.add('is-pop');
      filled++;
      edges.forEach((e) => {
        if (Number(e.dataset.from) < filled && Number(e.dataset.to) < filled) e.classList.remove('is-empty');
      });
      button.remove();
      tray.querySelectorAll('.is-hint').forEach((b) => b.classList.remove('is-hint'));
      if (filled === nodes.length) {
        msg.textContent = 'All ' + nodes.length + ' in order. Well done. Here is what each step does:';
        tray.hidden = true;
        list.hidden = false;
      } else {
        msg.textContent = 'Right. What comes next?';
      }
    };
  };

  for (const fig of document.querySelectorAll('[data-vis-mode]')) {
    const nodes = Array.from(fig.querySelectorAll('.vn'));
    const edges = Array.from(fig.querySelectorAll('.ve'));
    const list = fig.querySelector('[data-vis-details]');
    const items = Array.from(list.children);

    list.hidden = true;
    fig.querySelector('[data-vis-hint]').hidden = false;
    fig.classList.add('is-live');

    if (fig.dataset.visMode === 'order') order(fig, nodes, edges, items, list);
    else steps(fig, nodes, edges, items);
  }
})();
`;
