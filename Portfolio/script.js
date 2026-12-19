document.documentElement.classList.add('js');
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* Typing effect */
const roles = ['BSIT student', 'web development beginner', 'curious problem solver', 'future developer'];
const typed = $('#typed');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (still) {
  typed.textContent = roles[0];
} else {
  let r = 0, c = 0, del = false;
  (function tick() {
    const word = roles[r];
    typed.textContent = word.slice(0, c);
    if (!del && c === word.length) { del = true; return setTimeout(tick, 1400); }
    if (del && c === 0) { del = false; r = (r + 1) % roles.length; }
    c += del ? -1 : 1;
    setTimeout(tick, del ? 35 : 75);
  })();
}

/* Reveal, skill pips */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    $$('.pips', e.target).forEach(p => {
      const n = +p.dataset.n;
      $$('i', p).forEach((dot, i) => setTimeout(() => dot.classList.toggle('on', i < n), i * 120));
    });
    io.unobserve(e.target);
  });
}, { threshold: .15 });
$$('.reveal').forEach(el => io.observe(el));

/* Active nav link */
const links = $$('.side nav a');
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(l => {
      const on = l.getAttribute('href') === '#' + e.target.id;
      l.classList.toggle('active', on);
      if (on && innerWidth <= 1000) l.scrollIntoView({ inline: 'center', block: 'nearest' });
    });
  });
}, { rootMargin: '-40% 0px -55% 0px' });
$$('main section[id]').forEach(s => spy.observe(s));

/* Copy email */
const copy = $('#copy');
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('perezrick358@gmail.com');
    copy.textContent = 'Copied!';
  } catch (e) {
    copy.textContent = 'Press Ctrl+C';
  }
  setTimeout(() => (copy.textContent = 'Copy'), 1800);
});

$('#year').textContent = new Date().getFullYear();

/* Light / dark toggle */
const root = document.documentElement;
const meta = $('meta[name="theme-color"]');
const paint = t => { root.dataset.theme = t; if (meta) meta.content = t === 'dark' ? '#000000' : '#fafaf9'; };
paint(root.dataset.theme || 'dark');
$('#theme').addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  paint(next);
  try { localStorage.setItem('theme', next); } catch (e) {}
});
