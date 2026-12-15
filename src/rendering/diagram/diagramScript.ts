// Runs in the browser. Without it an interactive diagram still shows every step in a plain list.
export const diagramScript = `
(() => {
  for (const fig of document.querySelectorAll('[data-vis-interactive]')) {
    const nodes = Array.from(fig.querySelectorAll('.vn'));
    const edges = Array.from(fig.querySelectorAll('.ve'));
    const items = Array.from(fig.querySelectorAll('[data-vis-details] > li'));
    const panel = fig.querySelector('[data-vis-panel]');
    const controls = fig.querySelector('[data-vis-controls]');
    const prev = fig.querySelector('[data-vis-prev]');
    const next = fig.querySelector('[data-vis-next]');
    const seen = new Set();
    let current = -1;

    fig.querySelector('[data-vis-details]').hidden = true;
    for (const el of [panel, controls, fig.querySelector('[data-vis-hint]')]) el.hidden = false;
    fig.classList.add('is-live');

    const show = (i) => {
      current = i;
      seen.add(i);
      nodes.forEach((n, k) => {
        n.classList.toggle('is-active', k === i);
        n.classList.toggle('is-seen', seen.has(k));
        n.setAttribute('aria-pressed', String(k === i));
      });
      edges.forEach((e) => {
        e.classList.toggle('is-active', Number(e.dataset.from) === i);
      });
      const label = items[i].querySelector('strong').textContent;
      const detail = items[i].textContent.slice(label.length).replace(/^: /, '');
      panel.replaceChildren();
      const step = document.createElement('p');
      step.className = 'vis-step';
      step.textContent = 'Step ' + (i + 1) + ' of ' + nodes.length;
      const name = document.createElement('p');
      name.className = 'vis-name';
      name.textContent = label;
      panel.append(step, name);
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
        }
        const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[ev.key];
        const target = step && nodes[i + step];
        if (target) {
          ev.preventDefault();
          target.focus();
          show(i + step);
        }
      });
    });
    prev.addEventListener('click', () => current > 0 && show(current - 1));
    next.addEventListener('click', () => current < nodes.length - 1 && show(current + 1));
    panel.textContent = 'Press Start, or tap a box.';
    prev.disabled = true;
  }
})();
`;
