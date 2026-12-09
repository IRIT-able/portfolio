// Motion layer (anime.js v4, bundled locally — no CDN). Everything is rendered in its final
// state first; these functions animate *from* a start value, so nothing can get stuck hidden.
import { animate, stagger, utils, createAnimatable } from 'animejs';

const B = window.BENTO;
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt = (v, d) => (d ? (+v).toFixed(d) : String(Math.round(v))); // never zero-pad

function countUp(el, delay) {
  const to = +el.dataset.count, dec = +(el.dataset.dec || 0);
  if (reduce || Number.isNaN(to)) return;
  const o = { v: 0 };
  el.textContent = fmt(0, dec);
  animate(o, { v: to, duration: 1300, delay, ease: 'out(4)', onUpdate: () => (el.textContent = fmt(o.v, dec)) });
}

function chartIntro(t, delay) {
  $$('.num[data-count]', t).forEach((el) => countUp(el, delay));
  const dots = $$('.dot', t);
  if (dots.length) animate(dots, { scale: [0, 1], duration: 520, ease: 'outBack(1.6)', delay: stagger(14, { start: delay }) });
  const fills = $$('.gfill', t);
  if (fills.length) animate(fills, { scaleY: [0, 1], duration: 900, ease: 'outBack(1.3)', delay: stagger(70, { start: delay }) });
  const ticks = $$('.gauge line', t);
  if (ticks.length) animate(ticks, { opacity: [0, 1], scale: [0.6, 1], duration: 420, ease: 'out(3)', delay: stagger(16, { start: delay }) });
  const rows = $$('.kv li, .tl li', t);
  if (rows.length && rows.length < 20) animate(rows, { opacity: [0, 1], x: [-12, 0], duration: 600, ease: 'out(4)', delay: stagger(50, { start: delay }) });
}

function intro() {
  const tiles = $$('.tile:not([hidden])');
  if (reduce) { document.documentElement.classList.remove('pre-anim'); return; }
  utils.set(tiles, { opacity: 0 });
  document.documentElement.classList.remove('pre-anim');
  const vh = innerHeight;
  const onScreen = tiles.filter((t) => t.getBoundingClientRect().top < vh);
  const below = tiles.filter((t) => t.getBoundingClientRect().top >= vh);
  const mid = (onScreen.length - 1) / 2;
  animate(onScreen, { opacity: [0, 1], y: [30, 0], scale: [0.94, 1], duration: 900, ease: 'out(4)', delay: stagger(55, { from: 'center' }) });
  onScreen.forEach((t, i) => chartIntro(t, 200 + Math.abs(i - mid) * 55));
  // Tiles below the fold animate as they scroll in.
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      animate(e.target, { opacity: [0, 1], y: [30, 0], scale: [0.94, 1], duration: 800, ease: 'out(4)' });
      chartIntro(e.target, 150);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  below.forEach((t) => io.observe(t));
  setTimeout(() => below.forEach((t) => { if (getComputedStyle(t).opacity === '0') { io.unobserve(t); utils.set(t, { opacity: 1 }); } }), 8000);
}

// Mouse-only tilt (max ~3.5°, ~2.2° on 2×2)
if (!reduce) $$('.tile').forEach((t) => {
  if (t.classList.contains('prose')) return;
  const tilt = createAnimatable(t, { rotateX: 600, rotateY: 600, ease: 'out(3)' });
  t.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = t.getBoundingClientRect(), k = t.classList.contains('h2') ? 2.2 : 3.5;
    tilt.rotateY(((e.clientX - r.left) / r.width - 0.5) * k);
    tilt.rotateX(-((e.clientY - r.top) / r.height - 0.5) * k);
  });
  t.addEventListener('pointerleave', () => { tilt.rotateX(0); tilt.rotateY(0); });
  // Hover replies: bars bounce, dots ripple
  t.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'mouse') return;
    const fills = $$('.gfill', t);
    if (fills.length) animate(fills, { scaleY: [{ to: 1.06, duration: 180 }, { to: 1, duration: 600, ease: 'outElastic(1, .5)' }], delay: stagger(40) });
    const dots = $$('.dot', t);
    if (dots.length) animate(dots, { scale: [{ to: 0.7, duration: 160 }, { to: 1, duration: 520, ease: 'outElastic(1, .5)' }], delay: stagger(12) });
  });
});

// Palette + theme morph
let cur = B.computeVars(B.state.p, B.state.mode), morph = null;
function morphTo(p, mode, originEl) {
  const target = B.computeVars(p, mode), from = { ...cur };
  B.state.p = p; B.state.mode = mode; B.save();
  document.documentElement.dataset.mode = mode;
  syncControls();
  if (reduce) { B.applyVars(target); cur = target; return; }
  morph?.pause();
  const o = { t: 0 };
  morph = animate(o, { t: 1, duration: 720, ease: 'inOut(3)', onUpdate: () => {
    const v = {}; for (const k in target) v[k] = B.mix(from[k], target[k], o.t);
    B.applyVars(v); cur = v;
  } });
  const r = originEl.getBoundingClientRect(), ox = r.left + r.width / 2, oy = r.top + r.height / 2;
  const visible = $$('.tile').filter((t) => { const b = t.getBoundingClientRect(); return b.bottom > 0 && b.top < innerHeight; });
  animate(visible, {
    scale: [{ to: 0.97, duration: 220 }, { to: 1, duration: 650, ease: 'outElastic(1, .6)' }],
    delay: (el) => { const b = el.getBoundingClientRect(); return Math.hypot(b.left + b.width / 2 - ox, b.top + b.height / 2 - oy) * 0.3; },
  });
}

function syncControls() {
  $$('.swatch').forEach((s) => s.setAttribute('aria-pressed', String(+s.dataset.p === B.state.p)));
  const name = document.querySelector('.pal-name');
  if (name) name.textContent = B.palettes[B.state.p].name;
  const tb = document.querySelector('#theme-toggle');
  if (tb) tb.setAttribute('aria-label', B.state.mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
}

$$('.swatch').forEach((s) => s.addEventListener('click', () => morphTo(+s.dataset.p, B.state.mode, s)));
const tb = document.querySelector('#theme-toggle');
tb?.addEventListener('click', () => {
  morphTo(B.state.p, B.state.mode === 'dark' ? 'light' : 'dark', tb);
  if (!reduce) animate(tb.querySelectorAll('svg'), { rotate: [-120, 0], scale: [0.4, 1], duration: 700, ease: 'outBack(1.6)' });
});
syncControls();

// Project filter (progressive enhancement: without JS every project shows)
const filterBar = document.querySelector('.filters');
if (filterBar) {
  filterBar.hidden = false;
  const tiles = $$('[data-cats]');
  filterBar.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-filter]');
    if (!btn) return;
    const f = btn.dataset.filter;
    $$('button[data-filter]', filterBar).forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    const shown = [];
    tiles.forEach((t) => {
      const on = f === 'all' || t.dataset.cats.split('|').includes(f);
      t.hidden = !on;
      if (on) shown.push(t);
    });
    const status = document.querySelector('#filter-status');
    if (status) status.textContent = `${shown.length} project${shown.length === 1 ? '' : 's'} shown`;
    if (!reduce) animate(shown, { opacity: [0, 1], scale: [0.94, 1], duration: 500, ease: 'out(4)', delay: stagger(30) });
  });
}

document.fonts?.ready ? document.fonts.ready.then(intro) : intro();
