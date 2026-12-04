#!/usr/bin/env node
// token-contrast.mjs: WCAG 2.x contrast audit of CSS design tokens, light and dark.
// Offline, zero dependencies. Part of the uxlab skill.
//
// Usage:
//   node token-contrast.mjs <file.css> [more.css ...] [--pair fg:bg[:min]] [--all] [--json] [--strict]
//
// Reads custom properties from :root / html / @theme (light) and from .dark,
// [data-theme=dark] and prefers-color-scheme: dark (dark). Resolves var() chains
// across all files given, parses hex, rgb(), hsl(), bare HSL triplets (shadcn v3),
// oklch(), oklab() and color-mix(). Composites alpha over the surface and the
// surface over --background, then prints WCAG ratios for:
//   - every --x-foreground on --x (text, 4.5)
//   - --foreground on --background, --muted-foreground on each surface (text, 4.5)
//   - --destructive as error text on background/card (text, 4.5)
//   - --primary, --ring, --chart-1..5 on background/card (UI or graphic, 3.0)
//   - --input on --background (control boundary, 3.0 when it is the only cue)
// --pair adds custom pairs: fg:bg[:min]. Each side is a token, a literal colour (#fff, white,
// oklch(...)) or either with alpha (muted/40); a background can name the surface beneath it
// (destructive/80@card). Example: --pair white:destructive --pair muted-foreground:muted/40@card
// Pass node_modules/tailwindcss/theme.css too when tokens reference Tailwind's palette
// (var(--color-emerald-500)). Pairs follow the shadcn x / x-foreground convention:
// grep how a failing pair is really rendered before fixing it.
// --all prints passing pairs too. --strict exits 1 when any pair fails.

import { readFileSync } from 'node:fs';

const argv = process.argv.slice(2);
const files = [];
const extraPairs = [];
let asJson = false;
let strict = false;
let showAll = false;
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '--json') asJson = true;
  else if (a === '--strict') strict = true;
  else if (a === '--all') showAll = true;
  else if (a === '--pair') extraPairs.push(argv[++i]);
  else if (a === '-h' || a === '--help') { usage(); process.exit(0); }
  else files.push(a);
}
if (!files.length) { usage(); process.exit(2); }

function usage() {
  console.log('Usage: node token-contrast.mjs <file.css> [more.css ...] [--pair fg:bg[:min]] [--all] [--json] [--strict]');
}

// ---------- CSS collection ----------

function stripComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, '');
}

const DARK_CTX = /\.dark\b|\[data-(?:theme|mode|color-scheme)=["']?dark|prefers-color-scheme:\s*dark/;
const LIGHT_CTX = /:root|(?:^|[\s,>])html\b|@theme|\[data-(?:theme|mode|color-scheme)=["']?light|\.light\b/;

function collect(css, fileIndex) {
  const out = [];
  const stack = [];
  let buf = '';
  let order = 0;
  const flush = () => {
    const decl = buf.trim();
    buf = '';
    const m = decl.match(/^(--[A-Za-z0-9_-]+)\s*:\s*([\s\S]+)$/);
    if (!m || !stack.length) return;
    const ctx = stack.join(' ');
    const theme = DARK_CTX.test(ctx) ? 'dark' : LIGHT_CTX.test(ctx) ? 'light' : null;
    if (!theme) return;
    out.push({ theme, name: m[1], value: m[2].trim().replace(/\s*!important$/, ''), order: fileIndex * 1e6 + order++ });
  };
  let depth = 0;
  for (let i = 0; i < css.length; i++) {
    const ch = css[i];
    if (ch === '(') depth++;
    if (ch === ')') depth = Math.max(0, depth - 1);
    if (depth === 0 && ch === '{') { stack.push(buf.trim()); buf = ''; }
    else if (depth === 0 && ch === '}') { flush(); stack.pop(); }
    else if (depth === 0 && ch === ';') flush();
    else buf += ch;
  }
  return out;
}

const decls = [];
files.forEach((f, idx) => {
  let css;
  try { css = readFileSync(f, 'utf8'); } catch (e) { console.error(`cannot read ${f}: ${e.message}`); process.exit(2); }
  decls.push(...collect(stripComments(css), idx));
});
decls.sort((a, b) => a.order - b.order);

const light = new Map();
for (const d of decls) if (d.theme === 'light') light.set(d.name, d.value);
const dark = new Map(light);
for (const d of decls) if (d.theme === 'dark') dark.set(d.name, d.value);
const hasDark = decls.some((d) => d.theme === 'dark');

// ---------- var() resolution ----------

function resolve(value, map, seen = new Set()) {
  let v = value;
  for (let guard = 0; guard < 64 && v.includes('var('); guard++) {
    const start = v.indexOf('var(');
    let depth = 0;
    let end = -1;
    for (let i = start + 3; i < v.length; i++) {
      if (v[i] === '(') depth++;
      else if (v[i] === ')') { depth--; if (depth === 0) { end = i; break; } }
    }
    if (end < 0) return null;
    const inner = v.slice(start + 4, end);
    const comma = topLevelSplit(inner, ',');
    const name = comma[0].trim();
    const fallback = comma.length > 1 ? comma.slice(1).join(',').trim() : null;
    let rep = null;
    if (map.has(name) && !seen.has(name)) {
      const next = new Set(seen); next.add(name);
      rep = resolve(map.get(name), map, next);
    }
    if (rep == null && fallback != null) rep = resolve(fallback, map, seen);
    if (rep == null) return null;
    v = v.slice(0, start) + rep + v.slice(end + 1);
  }
  return v.trim();
}

function topLevelSplit(s, sep) {
  const parts = [];
  let depth = 0;
  let cur = '';
  for (const ch of s) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === sep && depth === 0) { parts.push(cur); cur = ''; } else cur += ch;
  }
  parts.push(cur);
  return parts;
}

// ---------- color math ----------

const clamp01 = (x) => Math.min(1, Math.max(0, x));
const toLin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toGam = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.sign(c) * Math.abs(c) ** (1 / 2.4) - 0.055);

function oklabToSrgb(L, a, b) {
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;
  const l = l_ ** 3, m = m_ ** 3, s = s_ ** 3;
  const R = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  const G = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  const B = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;
  const out = [R, G, B].map(toGam);
  const clipped = out.some((c) => c < -0.0005 || c > 1.0005);
  return { r: clamp01(out[0]), g: clamp01(out[1]), b: clamp01(out[2]), clipped };
}

function srgbToOklab({ r, g, b }) {
  const R = toLin(r), G = toLin(g), B = toLin(b);
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  return {
    L: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    a: 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    b: 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  };
}

function hslToRgb(h, s, l) {
  h = ((h % 360) + 360) % 360;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return { r: r + m, g: g + m, b: b + m };
}

function num(tok, pctScale = 1) {
  if (tok == null) return NaN;
  const t = String(tok).trim().toLowerCase();
  if (t === 'none') return 0;
  if (t.endsWith('%')) return (parseFloat(t) / 100) * pctScale;
  if (t.endsWith('deg')) return parseFloat(t);
  if (t.endsWith('turn')) return parseFloat(t) * 360;
  if (t.endsWith('rad')) return (parseFloat(t) * 180) / Math.PI;
  return parseFloat(t);
}

function fnInner(s) {
  const open = s.indexOf('(');
  const close = s.lastIndexOf(')');
  return open >= 0 && close > open ? s.slice(open + 1, close) : null;
}

function splitArgs(inner) {
  const [main, alphaPart] = topLevelSplit(inner, '/');
  let parts = topLevelSplit(main, ',').map((p) => p.trim()).filter(Boolean);
  if (parts.length === 1) parts = main.trim().split(/\s+/);
  let alpha = alphaPart != null ? num(alphaPart, 1) : 1;
  if (parts.length === 4 && alphaPart == null) { alpha = num(parts[3], 1); parts = parts.slice(0, 3); }
  return { parts, alpha: Number.isFinite(alpha) ? alpha : 1 };
}

const BARE_HSL = /^\s*-?[\d.]+(?:deg)?\s+[\d.]+%\s+[\d.]+%(?:\s*\/\s*[\d.]+%?)?\s*$/;

function parseColor(input) {
  if (input == null) return null;
  const s = input.trim().toLowerCase();
  if (s === 'transparent') return { r: 0, g: 0, b: 0, a: 0 };
  if (s === 'white') return { r: 1, g: 1, b: 1, a: 1 };
  if (s === 'black') return { r: 0, g: 0, b: 0, a: 1 };
  if (s.startsWith('#')) {
    let h = s.slice(1);
    if (h.length === 3 || h.length === 4) h = [...h].map((c) => c + c).join('');
    if (!/^[0-9a-f]{6}([0-9a-f]{2})?$/.test(h)) return null;
    const n = (i) => parseInt(h.slice(i, i + 2), 16) / 255;
    return { r: n(0), g: n(2), b: n(4), a: h.length === 8 ? n(6) : 1 };
  }
  if (/^rgba?\(/.test(s)) {
    const { parts, alpha } = splitArgs(fnInner(s));
    const [r, g, b] = parts.map((p) => num(p, 255) / 255);
    return [r, g, b].every(Number.isFinite) ? { r: clamp01(r), g: clamp01(g), b: clamp01(b), a: alpha } : null;
  }
  if (/^hsla?\(/.test(s) || BARE_HSL.test(s)) {
    const inner = s.startsWith('hsl') ? fnInner(s) : s;
    const { parts, alpha } = splitArgs(inner);
    const h = num(parts[0]), sat = num(parts[1], 1), l = num(parts[2], 1);
    if (![h, sat, l].every(Number.isFinite)) return null;
    return { ...hslToRgb(h, sat, l), a: alpha };
  }
  if (/^oklch\(/.test(s)) {
    const { parts, alpha } = splitArgs(fnInner(s));
    const L = num(parts[0], 1), C = num(parts[1], 0.4), H = num(parts[2]);
    if (![L, C, H].every(Number.isFinite)) return null;
    const rad = (H * Math.PI) / 180;
    return { ...oklabToSrgb(L, C * Math.cos(rad), C * Math.sin(rad)), a: alpha };
  }
  if (/^oklab\(/.test(s)) {
    const { parts, alpha } = splitArgs(fnInner(s));
    const L = num(parts[0], 1), A = num(parts[1], 0.4), B = num(parts[2], 0.4);
    if (![L, A, B].every(Number.isFinite)) return null;
    return { ...oklabToSrgb(L, A, B), a: alpha };
  }
  if (/^color-mix\(/.test(s)) return parseColorMix(fnInner(s));
  return null;
}

function parseColorMix(inner) {
  const args = topLevelSplit(inner, ',').map((x) => x.trim());
  if (args.length !== 3 || !args[0].startsWith('in ')) return null;
  const space = args[0].slice(3).trim().split(/\s+/)[0];
  const side = (arg) => {
    const m = arg.match(/^(.*?)(?:\s+([\d.]+%))?$/s);
    return { color: parseColor(m[1]), pct: m[2] != null ? parseFloat(m[2]) : null };
  };
  const A = side(args[1]);
  const B = side(args[2]);
  if (!A.color || !B.color) return null;
  let p1 = A.pct, p2 = B.pct;
  if (p1 == null && p2 == null) { p1 = 50; p2 = 50; }
  else if (p1 == null) p1 = 100 - p2;
  else if (p2 == null) p2 = 100 - p1;
  const sum = p1 + p2;
  if (sum <= 0) return null;
  const mult = Math.min(sum, 100) / 100;
  const w1 = p1 / sum, w2 = p2 / sum;
  const a = A.color.a * w1 + B.color.a * w2;
  if (a === 0) return { r: 0, g: 0, b: 0, a: 0 };
  const mix = (x, y) => (x * A.color.a * w1 + y * B.color.a * w2) / a;
  let rgb;
  let approx = false;
  if (space === 'srgb') {
    rgb = { r: mix(A.color.r, B.color.r), g: mix(A.color.g, B.color.g), b: mix(A.color.b, B.color.b) };
  } else {
    approx = space !== 'oklab';
    const la = srgbToOklab(A.color), lb = srgbToOklab(B.color);
    rgb = oklabToSrgb(mix(la.L, lb.L), mix(la.a, lb.a), mix(la.b, lb.b));
  }
  return { r: rgb.r, g: rgb.g, b: rgb.b, a: a * mult, clipped: rgb.clipped, approx };
}

function over(fg, bg) {
  const a = fg.a + bg.a * (1 - fg.a);
  if (a === 0) return { r: 0, g: 0, b: 0, a: 0 };
  const ch = (f, b) => (f * fg.a + b * bg.a * (1 - fg.a)) / a;
  return { r: ch(fg.r, bg.r), g: ch(fg.g, bg.g), b: ch(fg.b, bg.b), a };
}

const luminance = ({ r, g, b }) => 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
function ratio(c1, c2) {
  const l1 = luminance(c1), l2 = luminance(c2);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}
const hex = ({ r, g, b }) => '#' + [r, g, b].map((c) => Math.round(clamp01(c) * 255).toString(16).padStart(2, '0')).join('');

// ---------- pairs ----------

function lookupName(map, base) {
  for (const n of [`--${base}`, `--color-${base}`]) if (map.has(n)) return n;
  return null;
}

// A pair side is a token name, a literal colour (#fff, white, oklch(...)), either of them
// with an alpha suffix (muted/40), and for backgrounds an optional surface beneath (@card).
function parseSide(spec) {
  let base = spec.trim();
  let under = null;
  const at = base.lastIndexOf('@');
  if (at > 0) { under = base.slice(at + 1); base = base.slice(0, at); }
  let alpha = 1;
  const m = base.match(/^([^()]+)\/(\d{1,3})$/);
  if (m) { base = m[1]; alpha = Math.min(100, +m[2]) / 100; }
  return { base, alpha, under };
}

function sideColor(map, spec) {
  const { base, alpha, under } = parseSide(spec);
  const name = lookupName(map, base);
  let color = name ? parseColor(resolve(map.get(name), map)) : parseColor(base);
  if (color && alpha < 1) color = { ...color, a: color.a * alpha };
  return { color, under, raw: name ? resolve(map.get(name), map) ?? map.get(name) : base };
}

function buildPairs(map) {
  const names = new Set([...map.keys()].map((n) => n.replace(/^--(?:color-)?/, '')));
  const pairs = [];
  const add = (fg, bg, min, kind) => {
    if (names.has(fg) && names.has(bg) && !pairs.some((p) => p.fg === fg && p.bg === bg)) pairs.push({ fg, bg, min, kind });
  };
  add('foreground', 'background', 4.5, 'text');
  for (const n of names) {
    if (n.endsWith('-foreground') && n !== 'foreground' && n !== 'muted-foreground') {
      add(n, n.slice(0, -'-foreground'.length), 4.5, 'text-conv');
    }
  }
  const surfaces = ['background', 'card', 'popover', 'muted', 'secondary', 'accent'];
  for (const s of surfaces) add('muted-foreground', s, 4.5, 'text');
  for (const s of ['background', 'card']) add('destructive', s, 4.5, 'text-conv');
  for (const t of ['primary', 'ring']) for (const s of ['background', 'card']) add(t, s, 3, 'ui');
  for (let i = 1; i <= 8; i++) for (const s of ['background', 'card']) add(`chart-${i}`, s, 3, 'graphic');
  add('input', 'background', 3, 'ui-if-only-cue');
  for (const p of extraPairs) {
    const [fg, bg, min] = p.split(':');
    if (fg && bg) pairs.push({ fg, bg, min: min ? parseFloat(min) : 4.5, kind: 'custom' });
  }
  return pairs;
}

function evaluate(map, themeName) {
  if (!map.has('--color-white')) map.set('--color-white', '#ffffff');
  if (!map.has('--color-black')) map.set('--color-black', '#000000');
  const pageName = lookupName(map, 'background');
  const pageFallback = themeName === 'dark' ? { r: 0, g: 0, b: 0, a: 1 } : { r: 1, g: 1, b: 1, a: 1 };
  let page = pageName ? parseColor(resolve(map.get(pageName), map)) : null;
  page = page ? over(page, pageFallback) : pageFallback;
  const results = [];
  const unresolved = new Set();
  for (const p of buildPairs(map)) {
    const f = sideColor(map, p.fg);
    const b = sideColor(map, p.bg);
    if (!f.color) { unresolved.add(`${p.fg} = ${f.raw}`); continue; }
    if (!b.color) { unresolved.add(`${p.bg} = ${b.raw}`); continue; }
    let beneath = page;
    if (b.under) {
      const u = sideColor(map, b.under);
      if (!u.color) { unresolved.add(`${b.under} = ${u.raw}`); continue; }
      beneath = over(u.color, page);
    }
    const fg = f.color, bg = b.color;
    const surface = over(bg, beneath);
    const ink = over(fg, surface);
    const r = ratio(ink, surface);
    const notes = [];
    if (fg.a < 1) notes.push(`fg alpha ${+fg.a.toFixed(2)}`);
    if (bg.a < 1) notes.push(`bg alpha ${+bg.a.toFixed(2)} over ${b.under || 'page'}`);
    if (fg.clipped || bg.clipped) notes.push('out of sRGB gamut, clipped');
    if (fg.approx || bg.approx) notes.push('color-mix approximated in oklab');
    const pass = r >= p.min;
    results.push({ ...p, ratio: (pass ? Math.round(r * 100) : Math.floor(r * 100)) / 100, pass, fgHex: hex(ink), bgHex: hex(surface), notes });
  }
  return { theme: themeName, results, unresolved: [...unresolved] };
}

const reports = [evaluate(light, 'light')];
if (hasDark) reports.push(evaluate(dark, 'dark'));

if (asJson) {
  console.log(JSON.stringify({ files, reports }, null, 2));
} else {
  console.log(`token-contrast: ${files.join(', ')}`);
  if (!hasDark) console.log('(no dark-theme block found; light only)');
  for (const rep of reports) {
    const fails = rep.results.filter((r) => !r.pass);
    console.log(`\n${rep.theme.toUpperCase()}: ${rep.results.length} pairs, ${fails.length} fail`);
    const rows = showAll ? rep.results : fails;
    for (const r of rows) {
      const mark = r.pass ? 'ok  ' : 'FAIL';
      const note = r.notes.length ? `  (${r.notes.join('; ')})` : '';
      console.log(`  ${mark} ${`${r.fg} on ${r.bg}`.padEnd(46)} ${r.ratio.toFixed(2).padStart(6)} ${r.pass ? '>=' : '< '} ${r.min}  ${r.kind.padEnd(14)} ${r.fgHex} on ${r.bgHex}${note}`);
    }
    if (rep.unresolved.length) console.log(`  unresolved: ${rep.unresolved.join(' | ')}`);
  }
  console.log('\ntext-conv = paired only by shadcn naming; grep how the pair is rendered before fixing it.');
}

const anyFail = reports.some((r) => r.results.some((x) => !x.pass));
process.exit(strict && anyFail ? 1 : 0);
