// Bento palette engine. Inlined into <head> (before paint) by Base.astro so there's no colour flash.
// Deviations from the stock skill, for WCAG AA text contrast:
//  - ink is whichever of the two inks has higher contrast on the fill (not a fixed 0.32 luminance cut);
//  - pop/glow used as *text* get a "-t" variant nudged toward the ink until it reaches 4.5:1.
window.BENTO = (function () {
  var PALETTES = [
    { id: 'cobalt', name: 'Cobalt', a: '#0A64F5', b: '#6FA2FF', c: '#C9DAFA', d: '#A9C4FF', e: '#3D3DF5', f: '#0B1B3F', pop: '#0A64F5', glow: '#6FA2FF' },
    { id: 'citrus', name: 'Citrus Night', a: '#D4FF5A', b: '#F2793A', c: '#FBE78A', d: '#93B4FB', e: '#9C8CF7', f: '#1C2E1F', pop: '#1F9D55', glow: '#CBFF4D' },
    { id: 'forest', name: 'Forest', a: '#CBFF4D', b: '#1F9D55', c: '#F3EEDC', d: '#BDEBCB', e: '#3A5A3F', f: '#14241A', pop: '#1F9D55', glow: '#CBFF4D' },
    { id: 'sorbet', name: 'Sorbet', a: '#FF7A6B', b: '#FFC2D1', c: '#FFF07A', d: '#A8F0D1', e: '#C9B6FF', f: '#2B1E3A', pop: '#FF7A6B', glow: '#FFC2D1' },
    { id: 'ember', name: 'Mono Ember', a: '#FF5A1F', b: '#E9DFCF', c: '#D9CBB4', d: '#A3A39E', e: '#3A3A3A', f: '#141414', pop: '#FF5A1F', glow: '#FF5A1F' }
  ];
  var MODES = {
    light: { g1: '#D5D8DF', g2: '#BCC0CA', n: '#FFFFFF', k: '#161616', fg: '#121212', fgm: '#45494F', chrome: '#FFFFFF' },
    dark: { g1: '#0B0B0C', g2: '#000000', n: '#1A1A1A', k: '#242424', fg: '#F4F4F2', fgm: '#9A9A96', chrome: '#1A1A1A' }
  };
  var DARK = '#141414', LIGHT = '#F7F7F5';
  function rgb(h) { h = h.replace('#', ''); return [0, 2, 4].map(function (i) { return parseInt(h.slice(i, i + 2), 16); }); }
  function hex(c) { return '#' + c.map(function (v) { v = Math.round(Math.max(0, Math.min(255, v))); return (v < 16 ? '0' : '') + v.toString(16); }).join(''); }
  function mix(a, b, t) { var A = rgb(a), B = rgb(b); return hex(A.map(function (v, i) { return v + (B[i] - v) * t; })); }
  function lum(h) { var c = rgb(h).map(function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; }
  function contrast(x, y) { var a = lum(x), b = lum(y); return (Math.max(a, b) + .05) / (Math.min(a, b) + .05); }
  function ink(h) { return contrast(h, DARK) >= contrast(h, LIGHT) ? DARK : LIGHT; }
  function safe(col, bg, min) { var t = 0, out = col, toward = ink(bg); while (contrast(out, bg) < (min || 4.5) && t < 1) { t += .05; out = mix(col, toward, t); } return out; }
  function computeVars(pi, mode) {
    var p = PALETTES[pi], m = MODES[mode], v = {};
    'abcdef'.split('').forEach(function (s) { v[s] = p[s]; v[s + '-ink'] = ink(p[s]); });
    v.n = m.n; v['n-ink'] = ink(m.n); v.k = m.k; v['k-ink'] = ink(m.k);
    v.pop = p.pop; v.glow = p.glow; v.g1 = m.g1; v.g2 = m.g2; v.fg = m.fg; v.fgm = m.fgm; v.chrome = m.chrome;
    // Per-tile muted text and track tones that keep AA contrast against their own fill.
    ['a', 'b', 'c', 'd', 'e', 'f', 'n', 'k'].forEach(function (k) {
      var fill = v[k], ik = v[k + '-ink'], tr = .14;
      v[k + '-muted'] = safe(mix(fill, ik, .72), fill);
      var track = mix(fill, ik, tr);
      // If a lighter track would hurt ink contrast, shade the track the other way instead.
      if (contrast(ik, track) < 4.5) track = mix(fill, ik === LIGHT ? '#000000' : '#FFFFFF', tr);
      v[k + '-track'] = track;
    });
    v['pop-t'] = safe(p.pop, m.n); v['glow-t'] = safe(p.glow, p.f); v['glow-k'] = safe(p.glow, m.k);
    return v;
  }
  function applyVars(v) { var s = document.documentElement.style; for (var k in v) s.setProperty('--' + k, v[k]); }
  var mq = window.matchMedia && matchMedia('(prefers-color-scheme: light)');
  var state = { p: 0, mode: mq && mq.matches ? 'light' : 'dark' };
  try {
    var sp = localStorage.getItem('bento:palette'), sm = localStorage.getItem('bento:mode');
    if (sp !== null && PALETTES[+sp]) state.p = +sp;
    if (sm === 'light' || sm === 'dark') state.mode = sm;
  } catch (e) {}
  document.documentElement.dataset.mode = state.mode;
  applyVars(computeVars(state.p, state.mode));
  if (!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
    document.documentElement.classList.add('pre-anim');
    setTimeout(function () { document.documentElement.classList.remove('pre-anim'); }, 1600);
  }
  return {
    palettes: PALETTES, state: state, computeVars: computeVars, applyVars: applyVars, mix: mix,
    save: function () { try { localStorage.setItem('bento:palette', state.p); localStorage.setItem('bento:mode', state.mode); } catch (e) {} }
  };
})();
