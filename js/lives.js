// The year picker and the two choices. Without this file the page shows the 1851 life and both outcomes.
(() => {
  const root = document.getElementById('top');
  const lives = [...root.querySelectorAll('.life')];
  const years = [...root.querySelectorAll('.yr')];
  const say = document.getElementById('say');
  const text = (el, q) => el.querySelector(q).textContent.trim();

  function choose(life, c) {
    life.querySelectorAll('.pick').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.c === c)));
    life.querySelectorAll('.card').forEach(card => { card.hidden = card.dataset.c !== c; });
    life.querySelector('.waiting').hidden = c !== null;
  }

  function show(year) {
    years.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.year === year)));
    lives.forEach(life => {
      life.hidden = life.dataset.year !== year;
      choose(life, null);
    });
  }

  lives.forEach(life => {
    life.querySelector('.choices').hidden = false;
    life.querySelectorAll('.picked').forEach(h => { h.hidden = true; });
    life.querySelectorAll('.pick').forEach(b => b.addEventListener('click', () => {
      choose(life, b.dataset.c);
      const card = life.querySelector(`.card[data-c="${b.dataset.c}"]`);
      say.textContent = ['.now', '.later-head', '.later-head + p', '.next'].map(q => text(card, q)).join(' ');
    }));
  });
  years.forEach(b => b.addEventListener('click', () => {
    show(b.dataset.year);
    const life = lives.find(l => !l.hidden);
    say.textContent = `${b.dataset.year}. ${text(life, 'h1')} ${text(life, '.story')}`;
  }));

  root.querySelector('.years').hidden = false;
  show('1851');
})();
