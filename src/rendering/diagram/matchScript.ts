// Runs in the browser. Without it the pairs stay as a plain list of terms and meanings.
export const matchScript = `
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

  for (const game of document.querySelectorAll('[data-match]')) {
    const plain = game.querySelector('[data-match-plain]');
    const board = game.querySelector('[data-match-board]');
    const msg = game.querySelector('[data-match-msg]');
    const pairs = Array.from(plain.children).map((row) => ({
      term: row.querySelector('dt').textContent,
      meaning: row.querySelector('dd').textContent,
    }));
    let picked = null;
    let matched = 0;

    const makeButton = (text, index, side) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'match-card';
      button.textContent = text;
      button.dataset.pair = String(index);
      button.dataset.side = side;
      button.addEventListener('click', () => choose(button));
      return button;
    };

    const choose = (button) => {
      if (!picked || picked.dataset.side === button.dataset.side) {
        picked?.classList.remove('is-picked');
        picked = picked === button ? null : button;
        picked?.classList.add('is-picked');
        return;
      }
      if (picked.dataset.pair === button.dataset.pair) {
        for (const b of [picked, button]) {
          b.classList.remove('is-picked');
          b.classList.add('is-matched');
          b.disabled = true;
        }
        matched++;
        msg.textContent =
          matched === pairs.length
            ? 'All ' + pairs.length + ' matched. Well done.'
            : matched + ' of ' + pairs.length + ' matched.';
      } else {
        msg.textContent = 'Not a match. Try again.';
        for (const b of [picked, button]) {
          b.classList.remove('is-picked', 'is-wrong');
          void b.offsetWidth;
          b.classList.add('is-wrong');
        }
      }
      picked = null;
    };

    const indices = pairs.map((_, i) => i);
    game.querySelector('[data-match-left]').append(...indices.map((i) => makeButton(pairs[i].term, i, 'term')));
    game.querySelector('[data-match-right]').append(...shuffle(indices).map((i) => makeButton(pairs[i].meaning, i, 'meaning')));

    plain.hidden = true;
    board.hidden = false;
    game.querySelector('[data-match-hint]').hidden = false;
  }
})();
`;
