// Runs in the browser. It saves which parts are ticked, so progress stays after a reload.
export const guideScript = `
(() => {
  const key = 'study-guide:' + document.title;
  const boxes = Array.from(document.querySelectorAll('input[data-part]'));
  const count = document.querySelector('[data-done-count]');
  const fill = document.querySelector('.bar-fill');

  let saved = [];
  try { saved = JSON.parse(localStorage.getItem(key) || '[]'); } catch {}

  const update = () => {
    const done = boxes.filter((box) => box.checked).map((box) => box.dataset.part);
    for (const box of boxes) {
      document.querySelector('[data-rail="' + box.dataset.part + '"]')?.toggleAttribute('data-done', box.checked);
    }
    count.textContent = String(done.length);
    fill.style.setProperty('--progress', boxes.length ? String(done.length / boxes.length) : '0');
    try { localStorage.setItem(key, JSON.stringify(done)); } catch {}
  };

  for (const box of boxes) {
    box.checked = saved.includes(box.dataset.part);
    box.addEventListener('change', update);
  }
  update();
})();
`;
