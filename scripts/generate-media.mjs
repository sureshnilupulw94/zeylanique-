import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Keep in sync with src/styles/tokens.css (these are close approximations).
const C = {
  espresso: '#2B1D16', umber: '#4A3426', bronze: '#7A5A33', gold: '#C8A96B',
  champagne: '#E6D3A8', cashmere: '#D9C9B1', sand: '#EFE6D6', ivory: '#F8F4EC',
  olive: '#5E5B3F', sage: '#8B8A67', dusk: '#8A6A58', rose: '#B98F7A',
};
const RATIOS = { '16x9': [1600, 900], '4x5': [1200, 1500], '3x4': [1125, 1500], '9x16': [900, 1600] };

const n = (v) => Math.round(v * 10) / 10;
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => '#' + hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * t).toString(16).padStart(2, '0')).join('');
const rng = (seed) => { let s = seed >>> 0; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; };
const seedOf = (name) => [...name].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

function pts(w, base, amp, freq, r, steps = 90) {
  const [p1, p2, p3] = [r() * 7, r() * 7, r() * 7];
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const y = base + amp * (Math.sin(t * freq * 6.283 + p1) * 0.55 + Math.sin(t * freq * 13.2 + p2) * 0.3 + Math.sin(t * freq * 29.5 + p3) * 0.15);
    return [t * w, y];
  });
}
const fill = (p, w, h, dy = 0) => `M0 ${h} ` + p.map(([x, y]) => `L${n(x)} ${n(y + dy)}`).join(' ') + ` L${w} ${h}Z`;
const line = (p, dy = 0) => p.map(([x, y], i) => `${i ? 'L' : 'M'}${n(x)} ${n(y + dy)}`).join(' ');

function ridges(w, h, r, specs, far, near, terraces = 0) {
  return specs.map(([b, a, f], i) => {
    const t = specs.length > 1 ? i / (specs.length - 1) : 0;
    const col = mix(far, near, t);
    const p = pts(w, h * b, h * a, f, r);
    let s = `<path d="${fill(p, w, h)}" fill="${col}"/>`;
    if (terraces && i >= specs.length - terraces) {
      const g = h * 0.018;
      for (let k = 1; k < 9; k++) s += `<path d="${line(p, k * g)}" fill="none" stroke="${mix(col, C.gold, 0.35)}" stroke-width="${n(h * 0.0016)}" opacity=".35"/>`;
    }
    return s;
  }).join('');
}
const sun = (x, y, rad) =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${n(rad * 3.2)}" fill="${C.champagne}" opacity=".18"/><circle cx="${n(x)}" cy="${n(y)}" r="${n(rad)}" fill="url(#sunfill)"/>`;
// The Golden Thread: one fine champagne-gold line, used once per scene.
const thread = (w, h, y) =>
  `<path d="M-10 ${n(y)} C${n(w * 0.25)} ${n(y - h * 0.12)} ${n(w * 0.5)} ${n(y + h * 0.1)} ${n(w * 0.75)} ${n(y - h * 0.04)} S${n(w * 0.95)} ${n(y - h * 0.1)} ${w + 10} ${n(y - h * 0.08)}" fill="none" stroke="url(#gold)" stroke-width="${n(Math.min(w, h) * 0.002)}" opacity=".85"/>`;

const SCENES = {
  // A great rock rising from forest at dusk (generic, not a specific site).
  citadel(w, h, r) {
    const m = Math.min(w, h);
    let b = sun(w * 0.28, h * 0.34, m * 0.085);
    b += ridges(w, h, r, [[0.5, 0.04, 1.2], [0.56, 0.05, 1.6]], mix(C.champagne, C.dusk, 0.5), mix(C.champagne, C.dusk, 0.8));
    const cx = w * 0.62, yb = h * 0.66, rw = m * 0.3, rh = h * 0.4;
    b += `<path d="M${n(cx - rw)} ${n(yb + h * 0.1)} C${n(cx - rw * 0.92)} ${n(yb - rh * 0.35)} ${n(cx - rw * 0.6)} ${n(yb - rh * 0.92)} ${n(cx - rw * 0.36)} ${n(yb - rh)} L${n(cx + rw * 0.5)} ${n(yb - rh)} C${n(cx + rw * 0.75)} ${n(yb - rh * 0.8)} ${n(cx + rw * 0.96)} ${n(yb - rh * 0.2)} ${n(cx + rw)} ${n(yb + h * 0.1)}Z" fill="${mix(C.umber, C.dusk, 0.35)}"/>`;
    b += ridges(w, h, r, [[0.76, 0.04, 1.8], [0.86, 0.04, 2.4]], C.umber, C.espresso);
    return [[mix(C.dusk, C.espresso, 0.3), C.rose, C.champagne], b + thread(w, h, h * 0.2)];
  },
  // Misty terraced hills.
  highlands(w, h, r) {
    const m = Math.min(w, h);
    let b = sun(w * 0.7, h * 0.22, m * 0.06);
    b += ridges(w, h, r, [[0.42, 0.05, 1.1], [0.52, 0.06, 1.5], [0.64, 0.07, 1.9], [0.78, 0.06, 2.3]], mix(C.sage, C.champagne, 0.5), C.olive, 3);
    b += `<ellipse cx="${w / 2}" cy="${n(h * 0.56)}" rx="${n(w * 0.7)}" ry="${n(h * 0.05)}" fill="${C.ivory}" opacity=".22"/>`;
    return [[C.sand, C.champagne, mix(C.champagne, C.sage, 0.3)], b + thread(w, h, h * 0.16)];
  },
  // Low sun over open sea.
  shoreline(w, h, r) {
    const m = Math.min(w, h), yh = h * 0.58, cx = w * 0.5;
    let b = `<defs><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(C.rose, C.dusk, 0.4)}"/><stop offset="1" stop-color="${C.umber}"/></linearGradient></defs>`;
    b += sun(cx, yh - m * 0.04, m * 0.09);
    b += `<rect y="${n(yh)}" width="${w}" height="${n(h - yh)}" fill="url(#sea)"/>`;
    for (let k = 0; k < 15; k++) {
      const y = yh + (k * (h - yh)) / 17 + 6, hw = m * 0.03 * (1 + k * 0.5);
      b += `<path d="M${n(cx - hw)} ${n(y)} H${n(cx + hw)}" stroke="${C.champagne}" stroke-width="${n(m * 0.003)}" opacity="${n(0.55 - k * 0.03)}"/>`;
    }
    b += ridges(w, h, r, [[0.585, 0.012, 2.5]], C.umber, C.umber);
    b += `<path d="M0 ${h} L0 ${n(h * 0.88)} C${n(w * 0.3)} ${n(h * 0.82)} ${n(w * 0.6)} ${n(h * 0.95)} ${w} ${n(h * 0.86)} L${w} ${h}Z" fill="${mix(C.sand, C.cashmere, 0.4)}" opacity=".92"/>`;
    return [[mix(C.dusk, C.espresso, 0.2), C.rose, C.champagne], b + thread(w, h, h * 0.24)];
  },
  // Trunks, canopy and light shafts.
  forest(w, h, r) {
    const m = Math.min(w, h);
    let b = '';
    for (let i = 0; i < 3; i++) {
      const x = w * (0.15 + i * 0.3 + r() * 0.1);
      b += `<polygon points="${n(x)},0 ${n(x + m * 0.08)},0 ${n(x + m * 0.35)},${h} ${n(x + m * 0.2)},${h}" fill="${C.champagne}" opacity=".14"/>`;
    }
    [[14, 0.008], [10, 0.014], [6, 0.024]].forEach(([count, tw], L) => {
      const col = mix(C.sage, C.espresso, (L + 1) / 3.2);
      for (let i = 0; i < count; i++) {
        const x = (i + 0.2 + r() * 0.6) * (w / count), wt = m * tw, wb = wt * 1.5;
        b += `<polygon points="${n(x - wb)},${h} ${n(x - wt)},0 ${n(x + wt)},0 ${n(x + wb)},${h}" fill="${col}" opacity="${n(0.55 + L * 0.2)}"/>`;
      }
      for (let i = 0; i < count; i++) b += `<ellipse cx="${n(r() * w)}" cy="${n(r() * h * 0.16)}" rx="${n(m * (0.18 - L * 0.03))}" ry="${n(m * 0.09)}" fill="${col}" opacity=".9"/>`;
    });
    b += ridges(w, h, r, [[0.93, 0.02, 2]], C.espresso, C.espresso);
    return [[C.champagne, C.sand, C.ivory], b + thread(w, h, h * 0.3)];
  },
  // A stone viaduct among misty hills.
  arches(w, h, r) {
    const x0 = w * 0.12, x1 = w * 0.88, yTop = h * 0.5, yBot = h * 0.72, yD = yTop + h * 0.035;
    const pitch = (x1 - x0) / 9, aw = pitch * 0.62;
    let b = ridges(w, h, r, [[0.4, 0.05, 1.2], [0.5, 0.06, 1.7], [0.6, 0.05, 2.1]], mix(C.sage, C.champagne, 0.5), C.sage);
    let d = `M${n(x0)} ${n(yTop)} H${n(x1)} V${n(yBot)} H${n(x0)}Z`;
    for (let i = 0; i < 9; i++) {
      const ax = x0 + pitch * i + (pitch - aw) / 2, ay = yD + h * 0.02 + aw / 2;
      d += ` M${n(ax)} ${n(yBot)} V${n(ay)} A${n(aw / 2)} ${n(aw / 2)} 0 0 1 ${n(ax + aw)} ${n(ay)} V${n(yBot)}Z`;
    }
    b += `<path d="${d}" fill-rule="evenodd" fill="${mix(C.umber, C.dusk, 0.3)}"/>`;
    b += `<ellipse cx="${w / 2}" cy="${n(h * 0.72)}" rx="${n(w * 0.7)}" ry="${n(h * 0.06)}" fill="${C.ivory}" opacity=".3"/>`;
    b += ridges(w, h, r, [[0.84, 0.04, 1.6]], C.olive, C.espresso);
    return [[C.sand, C.champagne, mix(C.sage, C.champagne, 0.4)], b + thread(w, h, h * 0.18)];
  },
  // Sea ramparts with crenellations and a tower.
  fort(w, h, r) {
    const m = Math.min(w, h), x0 = w * 0.08, yt = h * 0.52, yb = h * 0.7, mw = w * 0.026, mh = h * 0.022;
    const count = Math.floor((w * 0.84) / (mw * 2));
    let d = `M${n(x0)} ${n(yb)} V${n(yt)}`, x = x0;
    for (let i = 0; i < count; i++) { d += ` V${n(yt - mh)} H${n(x + mw)} V${n(yt)} H${n(x + mw * 2)}`; x += mw * 2; }
    d += ` V${n(yb)}Z`;
    let b = sun(w * 0.8, h * 0.3, m * 0.06);
    b += `<rect y="${n(yb)}" width="${w}" height="${n(h - yb)}" fill="${mix(C.umber, C.espresso, 0.3)}"/>`;
    b += `<path d="${d}" fill="${mix(C.umber, C.dusk, 0.25)}"/>`;
    const tx = w * 0.4, tw = m * 0.09, ty = h * 0.34;
    b += `<rect x="${n(tx)}" y="${n(ty)}" width="${n(tw)}" height="${n(yb - ty)}" fill="${C.umber}"/><polygon points="${n(tx - 8)},${n(ty)} ${n(tx + tw / 2)},${n(ty - h * 0.06)} ${n(tx + tw + 8)},${n(ty)}" fill="${C.espresso}"/>`;
    for (let i = 0; i < 4; i++) b += `<rect x="${n(tx + tw * 0.4)}" y="${n(ty + h * 0.03 + i * h * 0.05)}" width="${n(tw * 0.2)}" height="${n(h * 0.02)}" fill="${C.gold}" opacity=".8"/>`;
    for (let k = 0; k < 8; k++) b += `<path d="M${n(w * 0.1 + r() * w * 0.7)} ${n(yb + (k + 1) * (h - yb) / 10)} h${n(m * 0.08)}" stroke="${C.champagne}" stroke-width="${n(m * 0.002)}" opacity=".3"/>`;
    return [[mix(C.dusk, C.espresso, 0.3), C.rose, C.champagne], b + thread(w, h, h * 0.22)];
  },
  // Lotus and rows of lamps at night.
  temple(w, h, r) {
    const m = Math.min(w, h), cx = w / 2, cy = h * 0.76, pl = m * 0.34, pw = pl * 0.26;
    let b = '';
    for (let i = 0; i < 40; i++) b += `<circle cx="${n(r() * w)}" cy="${n(r() * h * 0.4)}" r="${n(m * 0.0015 + r() * m * 0.0015)}" fill="${C.champagne}" opacity="${n(0.3 + r() * 0.5)}"/>`;
    [[0.34, 0.2], [0.26, 0.14], [0.18, 0.08]].forEach(([wf, yf], i) => {
      b += `<polygon points="${n(cx - m * wf)},${n(h * (0.4 + i * 0.06))} ${n(cx - m * wf * 0.55)},${n(h * (0.3 + i * 0.06))} ${n(cx + m * wf * 0.55)},${n(h * (0.3 + i * 0.06))} ${n(cx + m * wf)},${n(h * (0.4 + i * 0.06))}" fill="#1A110C"/>`;
    });
    b += `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(pl * 1.3)}" fill="${C.gold}" opacity=".08"/>`;
    for (let a = -70; a <= 70; a += 20) {
      b += `<g transform="translate(${n(cx)} ${n(cy)}) rotate(${a})"><path d="M0 0 C${n(-pw)} ${n(-pl * 0.35)} ${n(-pw * 0.6)} ${n(-pl * 0.8)} 0 ${n(-pl)} C${n(pw * 0.6)} ${n(-pl * 0.8)} ${n(pw)} ${n(-pl * 0.35)} 0 0Z" fill="${C.gold}" fill-opacity=".08" stroke="url(#gold)" stroke-width="${n(m * 0.002)}"/></g>`;
    }
    for (let i = 0; i < 17; i++) {
      const x = w * (0.06 + i * 0.0545), y = h * 0.92 - (i % 2) * h * 0.012;
      b += `<circle cx="${n(x)}" cy="${n(y)}" r="${n(m * 0.024)}" fill="${C.gold}" opacity=".12"/><circle cx="${n(x)}" cy="${n(y)}" r="${n(m * 0.007)}" fill="${C.champagne}"/>`;
    }
    return [['#1A110C', C.espresso, mix(C.umber, C.bronze, 0.5)], b];
  },
  // Night sky with a gold constellation thread.
  night(w, h, r) {
    const m = Math.min(w, h);
    let b = '';
    for (let i = 0; i < 90; i++) b += `<circle cx="${n(r() * w)}" cy="${n(r() * h * 0.6)}" r="${n(m * 0.001 + r() * m * 0.0018)}" fill="${C.ivory}" opacity="${n(0.25 + r() * 0.6)}"/>`;
    b += `<circle cx="${n(w * 0.75)}" cy="${n(h * 0.2)}" r="${n(m * 0.2)}" fill="${C.champagne}" opacity=".07"/><circle cx="${n(w * 0.75)}" cy="${n(h * 0.2)}" r="${n(m * 0.05)}" fill="${C.champagne}" opacity=".9"/>`;
    const cs = Array.from({ length: 7 }, (_, i) => [w * (0.1 + i * 0.13), h * (0.18 + Math.sin(i * 1.7) * 0.08 + i * 0.03)]);
    b += `<path d="${line(cs)}" fill="none" stroke="url(#gold)" stroke-width="${n(m * 0.002)}" opacity=".85"/>`;
    cs.forEach(([x, y]) => (b += `<circle cx="${n(x)}" cy="${n(y)}" r="${n(m * 0.005)}" fill="${C.champagne}"/>`));
    b += ridges(w, h, r, [[0.7, 0.05, 1.3], [0.8, 0.05, 1.9], [0.9, 0.04, 2.6]], mix(C.umber, C.bronze, 0.3), '#120B08');
    return [['#120B08', C.espresso, mix(C.umber, C.bronze, 0.4)], b];
  },
};

function render(name, w, h, seed) {
  const r = rng(seed);
  const [sky, body] = SCENES[name](w, h, r);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset=".55" stop-color="${sky[1]}"/><stop offset="1" stop-color="${sky[2]}"/></linearGradient>
<linearGradient id="gold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.bronze}"/><stop offset=".5" stop-color="${C.champagne}"/><stop offset="1" stop-color="${C.gold}"/></linearGradient>
<radialGradient id="sunfill"><stop offset="0" stop-color="${C.ivory}"/><stop offset="1" stop-color="${C.champagne}"/></radialGradient>
<radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="${C.espresso}" stop-opacity="0"/><stop offset="1" stop-color="${C.espresso}" stop-opacity=".35"/></radialGradient>
<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="${seed % 100}" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .17 0 0 0 0 .11 0 0 0 0 .09 0 0 0 .55 0"/></filter>
</defs>
<rect width="${w}" height="${h}" fill="url(#sky)"/>
${body}
<rect width="${w}" height="${h}" fill="url(#vig)"/>
<rect width="${w}" height="${h}" filter="url(#grain)" opacity=".18"/>
</svg>`;
}

const out = join(process.cwd(), 'public', 'media');
mkdirSync(out, { recursive: true });
for (const name of Object.keys(SCENES))
  for (const [ratio, [w, h]] of Object.entries(RATIOS))
    writeFileSync(join(out, `${name}-${ratio}.svg`), render(name, w, h, seedOf(name)));
console.log(`Wrote ${Object.keys(SCENES).length * Object.keys(RATIOS).length} files to public/media`);
