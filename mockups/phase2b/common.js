/* Shared helpers for the round 2 mockups. All numbers come from data.js, a real Deadlock API snapshot
   taken through the site's own code on 13 Nov 2026 (see "takenAt"). Nothing here is invented. */
const D = window.DATA;
const A = '../../src/assets/';
const $ = (sel) => document.querySelector(sel);
const int = (n) => n.toLocaleString('en-US');
const pct = (n, d = 1) => n.toFixed(d) + '%';
const delta = (n, d = 1) => (n >= 0 ? '+' : '−') + Math.abs(n).toFixed(d);
const nameOf = (slug) => D.names[slug] || slug;
const itemSlug = (name) => name.toLowerCase().replace(/'/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const wordmark = (slug) => {
  // hero name lettering from the game; a few heroes only have a png
  const png = ['abrams', 'billy', 'drifter', 'dynamo', 'holliday', 'mcginnis', 'rat-king', 'seven', 'venator'];
  return `${A}names/${slug}.${png.includes(slug) ? 'png' : 'svg'}`;
};

/* Tier mark: a plain letter. No wings, no gems. */
const tierMark = (t) => `<span class="tmark t-${t.replace('+', 'p')}" aria-label="${t} tier">${t}</span>`;

/* A win rate on a fixed 42% to 58% scale: a tick at 50%, a line for the 95% range, a dot for the value. */
function rangeBar(rate) {
  const x = (v) => Math.max(0, Math.min(100, ((v - 42) / 16) * 100));
  return `<span class="rangebar" title="Range ${rate.low} to ${rate.high}%" aria-hidden="true"><i class="mid"></i><i class="span" style="left:${x(rate.low)}%;width:${Math.max(1.5, x(rate.high) - x(rate.low))}%"></i><i class="dot" style="left:${x(rate.shrunk)}%"></i></span>`;
}

/* Daily win rate as a line with the 50% line drawn in. */
function trendSvg(points, w = 900, h = 200) {
  const vals = points.map((p) => p.winRate);
  const lo = Math.floor(Math.min(...vals, 50) - 0.5), hi = Math.ceil(Math.max(...vals) + 0.5);
  const x = (i) => 40 + (i / (points.length - 1)) * (w - 56), y = (v) => 12 + (1 - (v - lo) / (hi - lo)) * (h - 44);
  const line = points.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(p.winRate).toFixed(1)}`).join(' ');
  const day = (t) => new Date(t * 1000).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
  let grid = '';
  for (let v = lo; v <= hi; v++) grid += `<line x1="40" x2="${w - 16}" y1="${y(v)}" y2="${y(v)}" class="${v === 50 ? 'fifty' : 'grid'}"/><text x="32" y="${y(v) + 4}" text-anchor="end">${v}%</text>`;
  const ticks = [0, Math.floor(points.length / 3), Math.floor((2 * points.length) / 3), points.length - 1]
    .map((i) => `<text x="${x(i)}" y="${h - 8}" text-anchor="middle">${day(points[i].t)}</text>`).join('');
  return `<svg class="trend" viewBox="0 0 ${w} ${h}" role="img" aria-label="Daily win rate this patch">${grid}<path d="${line} L${x(points.length - 1)} ${y(lo)} L${x(0)} ${y(lo)} Z" class="area"/><path d="${line}" class="line"/>${ticks}</svg>`;
}

const stampText = (meta, unit = 'matches') => {
  const since = new Date(meta.window.from * 1000).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
  return `<b>${int(meta.matches)}</b> ${unit} this patch, since ${since} · snapshot ${new Date(D.takenAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}`;
};

const RANKN = { Initiate: 1, Seeker: 2, Acolyte: 3, Sentinel: 4, Mystic: 5, Ritualist: 6, Emissary: 7, Oracle: 8, Phantom: 9, Ascendant: 10, Eternus: 11 };
const slugOf = (n) => Object.keys(D.names).find((s) => D.names[s] === n);

/* Mockup-only switch: ?theme=king in the address shows the Hidden King theme. */
const params = new URLSearchParams(location.search);
document.documentElement.dataset.theme = params.get('theme') === 'king' ? 'king' : 'arch';
function toggleTheme() {
  const d = document.documentElement;
  d.dataset.theme = d.dataset.theme === 'king' ? 'arch' : 'king';
}
