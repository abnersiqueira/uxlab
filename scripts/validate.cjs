#!/usr/bin/env node
// uxlab validation runner: playwright-core with the browser pw.sh picks, in a clean context per
// width and colour scheme. Run it through scripts/pw.sh, which resolves playwright-core and
// axe-core from ~/.cache/uxlab/tools.
//
//   pw.sh validate shots <url> [url...]   screenshot matrix: every width x every scheme, full page
//   pw.sh validate a11y  <url> [url...]   axe (WCAG 2.2 A/AA) per scheme + the accessibility tree
//   pw.sh validate keys  <url>            keyboard walk: focus order and a visible focus indicator
//   pw.sh validate contrast <url> [...]   rendered text contrast per scheme, alpha composited through ancestors
//   pw.sh validate sweep <url> [url...]   every width from 320 to 1920: what runs past the edge, and where
//   pw.sh validate login <url>            sign in by hand once; the session is reused by --auth
//
// Options:
//   --widths 1440x900,390x844   viewports; a width under 600 is emulated as a phone (touch, DPR 2)
//   --schemes light,dark        prefers-color-scheme per context
//   --theme-class dark          also toggle this class on <html> for the dark scheme (class-based themes)
//   --reduced-motion            emulate prefers-reduced-motion: reduce
//   --name inbox-empty          file name stem (default: from the URL path); one per state you reach
//   --wait main                 selector to wait for before capturing
//   --click "text=Menu"         click this first, to reach a menu, a dialog or a tab
//   --at 900,1100               sweep: extra widths, for breakpoints that live in JavaScript
//   --settle 400                ms to wait after load (and after a theme switch)
//   --tabs 30                   stops in the keyboard walk
//   --auth .uxlab/auth.json     storage state saved by `login` (keep it out of git)
//   --out .uxlab/validate       output folder
//   --headed                    show the browser
"use strict";
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright-core");

const CONTRAST_JS = "(() => {\n  const cv = document.createElement('canvas'); cv.width = cv.height = 1;\n  const cx = cv.getContext('2d', { willReadFrequently: true });\n  const rgba = c => { cx.clearRect(0,0,1,1); cx.fillStyle = '#000'; cx.fillStyle = c; cx.fillRect(0,0,1,1); const d = cx.getImageData(0,0,1,1).data; return [d[0]/255, d[1]/255, d[2]/255, d[3]/255]; };\n  const over = (f, b) => { const a = f[3] + b[3]*(1-f[3]); return a ? [0,1,2].map(i => (f[i]*f[3] + b[i]*b[3]*(1-f[3]))/a).concat(a) : [0,0,0,0]; };\n  const lum = c => { const l = v => v <= 0.04045 ? v/12.92 : ((v+0.055)/1.055)**2.4; return 0.2126*l(c[0]) + 0.7152*l(c[1]) + 0.0722*l(c[2]); };\n  const bgOf = el => { const layers = []; for (let e = el; e; e = e.parentElement) { const c = rgba(getComputedStyle(e).backgroundColor); if (c[3] > 0) { layers.push(c); if (c[3] >= 1) break; } }\n    let bg = [1,1,1,1]; for (let i = layers.length - 1; i >= 0; i--) bg = over(layers[i], bg); return bg; };\n  const out = [], seen = new Set(), w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);\n  while (w.nextNode()) {\n    const el = w.currentNode.parentElement;\n    if (!el || seen.has(el) || !w.currentNode.textContent.trim()) continue; seen.add(el);\n    const s = getComputedStyle(el), r = el.getBoundingClientRect();\n    if (s.visibility === 'hidden' || r.width === 0 || r.height === 0 || el.closest('[disabled],[aria-disabled=\"true\"]')) continue;\n    let op = 1; for (let e = el; e; e = e.parentElement) op *= +getComputedStyle(e).opacity;\n    const bg = bgOf(el), c = rgba(s.color); c[3] *= op; const fg = over(c, bg);\n    const ratio = (Math.max(lum(fg), lum(bg)) + 0.05) / (Math.min(lum(fg), lum(bg)) + 0.05);\n    const size = parseFloat(s.fontSize), need = (size >= 24 || (+s.fontWeight >= 700 && size >= 18.66)) ? 3 : 4.5;\n    if (ratio < need) out.push(ratio.toFixed(2) + ' < ' + need + ' | ' + size + 'px ' + s.fontWeight + ' | ' + el.tagName.toLowerCase() + ' | \"' + el.textContent.trim().slice(0, 40) + '\"');\n  }\n  return out.slice(0, 40).join('\\n') || 'no text below threshold';\n})()";
const WCAG = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function parse(argv) {
  const o = { cmd: argv[0], urls: [], widths: "1440x900,390x844", schemes: "light,dark", themeClass: "",
    reducedMotion: false, name: "", wait: "", click: "", at: "", settle: 400, tabs: 30, auth: "", out: ".uxlab/validate", headed: false };
  for (let i = 1; i < argv.length; i++) {
    const a = argv[i], v = () => { if (i + 1 >= argv.length) usage(); return argv[++i]; };
    if (a === "--widths") o.widths = v();
    else if (a === "--schemes") o.schemes = v();
    else if (a === "--theme-class") o.themeClass = v();
    else if (a === "--reduced-motion") o.reducedMotion = true;
    else if (a === "--name") o.name = v();
    else if (a === "--wait") o.wait = v();
    else if (a === "--click") o.click = v();
    else if (a === "--at") o.at = v();
    else if (a === "--settle") o.settle = parseInt(v(), 10) || 0;
    else if (a === "--tabs") o.tabs = parseInt(v(), 10) || 30;
    else if (a === "--auth") o.auth = v();
    else if (a === "--out") o.out = v();
    else if (a === "--headed") o.headed = true;
    else if (a.startsWith("-")) usage();
    else o.urls.push(a);
  }
  if (!["shots", "a11y", "keys", "contrast", "sweep", "login"].includes(o.cmd) || !o.urls.length) usage();
  o.widths = o.widths.split(",").map((s) => s.split("x").map(Number));
  o.schemes = o.schemes.split(",").map((s) => s.trim()).filter(Boolean);
  o.out = path.resolve(o.out);
  return o;
}
function usage() {
  console.error("usage: validate <shots|a11y|keys|contrast|sweep|login> <url> [url...] [options]; see the header of validate.cjs");
  process.exit(1);
}
const stem = (o, url) => o.name || (new URL(url).pathname.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "") || "home");

async function launch(o, headed) {
  return chromium.launch({ channel: process.env.CHROME_PATH ? undefined : "chrome",
    executablePath: process.env.CHROME_PATH || undefined, headless: !(headed || o.headed) });
}
async function open(browser, o, url, [w, h], scheme) {
  const sweeping = o.cmd === "sweep";
  const phone = w < 600 && !sweeping; // phone emulation widens its viewport to fit what overflows
  const ctx = await browser.newContext({
    viewport: { width: w, height: h }, deviceScaleFactor: phone ? 2 : 1, isMobile: phone, hasTouch: phone,
    colorScheme: scheme || "light", reducedMotion: o.reducedMotion ? "reduce" : "no-preference",
    storageState: o.auth && fs.existsSync(o.auth) ? o.auth : undefined,
  });
  if (sweeping) await ctx.addInitScript({ path: path.join(process.env.UXLAB_ROOT, "skills/uxlab/vendor/viewport-audit/measure.js") });
  const page = await ctx.newPage();
  const response = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
  await page.waitForLoadState("load", { timeout: 10000 }).catch(() => {}); // an image may never load
  if (o.wait) await page.waitForSelector(o.wait, { state: "visible", timeout: 20000 });
  if (o.themeClass) await page.evaluate(([c, on]) => document.documentElement.classList.toggle(c, on), [o.themeClass, scheme === "dark"]);
  await sleep(o.settle);
  if (o.click) {
    await page.click(o.click, { timeout: 10000 });
    await sleep(o.settle);
  }
  return { ctx, page, status: response?.status() ?? 0 };
}

async function shots(o) {
  const browser = await launch(o);
  const files = [];
  try {
    for (const url of o.urls) for (const size of o.widths) for (const scheme of o.schemes) {
      const { ctx, page } = await open(browser, o, url, size, scheme);
      const file = path.join(o.out, `${stem(o, url)}-${size[0]}-${scheme}.png`);
      await page.screenshot({ path: file, fullPage: true });
      files.push(path.relative(process.cwd(), file));
      const content = await page.evaluate(() => document.documentElement.scrollWidth);
      if (content > size[0]) files.push(`  ${content}px of content in a ${size[0]}px viewport: the shot is as wide as the content, a real screen cuts it or scrolls sideways`);
      await ctx.close();
    }
  } finally { await browser.close(); }
  console.log(files.join("\n"));
}

async function a11y(o) {
  const axePath = require.resolve("axe-core/axe.min.js");
  const browser = await launch(o);
  let total = 0;
  try {
    for (const url of o.urls) for (const scheme of o.schemes) {
      const { ctx, page } = await open(browser, o, url, o.widths[0], scheme);
      await page.addScriptTag({ path: axePath });
      const r = await page.evaluate((tags) => window.axe.run(document, { runOnly: { type: "tag", values: tags } }), WCAG);
      const base = path.join(o.out, `${stem(o, url)}-${scheme}`);
      fs.writeFileSync(base + ".axe.json", JSON.stringify({ url, scheme, violations: r.violations, incomplete: r.incomplete }, null, 2));
      fs.writeFileSync(base + ".aria.yml", await page.locator("body").ariaSnapshot(), "utf8");
      console.log(`${url} (${scheme}): ${r.violations.length} violations, ${r.incomplete.length} to check by eye`);
      for (const v of r.violations) {
        total += v.nodes.length;
        console.log(`  [${v.impact}] ${v.id} x${v.nodes.length}: ${v.help} | ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" ; ")}`);
      }
      await ctx.close();
    }
  } finally { await browser.close(); }
  console.log(`axe: ${total} failing nodes. Reports and accessibility trees in ${path.relative(process.cwd(), o.out) || "."}/`);
}

async function keys(o) {
  const browser = await launch(o);
  try {
    const { ctx, page } = await open(browser, o, o.urls[0], o.widths[0], o.schemes[0]);
    for (let i = 1; i <= o.tabs; i++) {
      await page.keyboard.press("Tab");
      console.log(String(i).padStart(2) + " | " + await page.evaluate(() => {
        const e = document.activeElement;
        if (!e || e === document.body) return "BODY (focus left the page or nothing is focusable)";
        const r = e.getBoundingClientRect(), s = getComputedStyle(e);
        const name = (e.getAttribute("aria-label") || e.textContent || e.getAttribute("title") || "").trim().replace(/\s+/g, " ").slice(0, 40);
        const ring = s.outlineStyle !== "none" && parseFloat(s.outlineWidth) > 0 ? "outline" : s.boxShadow !== "none" ? "shadow" : "NO VISIBLE FOCUS";
        return [e.tagName.toLowerCase(), JSON.stringify(name), `${Math.round(r.x)},${Math.round(r.y)}`, ring].join(" | ");
      }));
    }
    await page.screenshot({ path: path.join(o.out, `${stem(o, o.urls[0])}-focus-last.png`) });
    await ctx.close();
  } finally { await browser.close(); }
}

async function contrast(o) {
  // Ignores background images and gradients: verify every hit by eye.
  const browser = await launch(o);
  try {
    for (const url of o.urls) for (const scheme of o.schemes) {
      const { ctx, page } = await open(browser, o, url, o.widths[0], scheme);
      console.log(`${url} (${scheme}):\n` + await page.evaluate(CONTRAST_JS));
      await ctx.close();
    }
  } finally { await browser.close(); }
}

// Both sides of every width breakpoint in the loaded CSS. A media query's rem and em are always 16px.
function breakpoints() {
  const found = new Set();
  const walk = (rules) => {
    for (const r of rules ?? []) {
      for (const [feature] of (r.media?.mediaText ?? "").matchAll(/\([^()]*width[^()]*\)/g))
        for (const [, n, unit] of feature.matchAll(/([\d.]+)(px|rem|em)/g)) {
          const px = Math.round(n * (unit === "px" ? 1 : 16));
          for (const w of [px - 1, px, px + 1]) found.add(w);
        }
      try { walk(r.styleSheet?.cssRules ?? r.cssRules); } catch {} // cross-origin
    }
  };
  for (const sheet of document.styleSheets) try { walk(sheet.cssRules); } catch {}
  return [...found];
}

// Upstream's measure() skips what is not visible. Visually hidden 1px controls (sr-only, Base UI's inputs) sit past the edge on purpose.
function measure() {
  const hidden = [...document.body.querySelectorAll("*")].filter((el) => {
    const r = el.getBoundingClientRect();
    return r.width <= 1 && r.height <= 1 && (r.left < 0 || r.right > document.documentElement.clientWidth);
  }).map((el) => [el, el.style.visibility]);
  for (const [el] of hidden) el.style.visibility = "hidden";
  const result = window.__viewportAudit.measure();
  for (const [el, was] of hidden) el.style.visibility = was;
  return { ...result, cuts: cuts() };

  // Upstream leaves out whatever a container clips. An app shell with overflow: hidden cuts controls nobody can scroll to.
  // A transform on the way up means a carousel or a parked drawer, and a scroller means the content can be reached.
  function cuts() {
    const edge = document.documentElement.clientWidth, found = [];
    const label = (el) => el.localName + (el.id ? `#${el.id}` : "") + [...el.classList].slice(0, 2).map((c) => `.${c}`).join("");
    for (const el of document.body.querySelectorAll("*")) {
      const r = el.getBoundingClientRect();
      if (r.width <= 1 || r.height <= 1 || r.right <= edge + 1) continue;
      const text = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.data).join("").trim();
      if (!text && !el.matches("a[href], button, input, select, textarea")) continue;
      if (getComputedStyle(el).visibility === "hidden" || el.closest("[aria-hidden=true], [inert]")) continue;
      for (let p = el; p && p !== document.body; p = p.parentElement) {
        const s = getComputedStyle(p);
        if (p !== el && /auto|scroll/.test(s.overflowX)) break;
        if (p !== el && /hidden|clip/.test(s.overflowX) && s.textOverflow !== "ellipsis" && p.getBoundingClientRect().right < r.right - 1) {
          found.push(`${label(p)} cuts ${label(el)} "${(text || el.getAttribute("aria-label") || el.textContent.trim()).slice(0, 40)}"`);
          break;
        }
        if (s.transform !== "none" || s.translate !== "none") break;
      }
    }
    return found;
  }
}

// Adapted from sweep.mjs in jakubkrehel/skills, skills/viewport-audit (MIT). See NOTICE.
async function sweepOne(browser, o, url) {
  const { ctx, page, status } = await open(browser, o, url, [320, 900], o.schemes[0]);
  await Promise.race([page.evaluate(() => window.__viewportAudit.settle()), sleep(10000)]); // an image may never load
  const grid = Array.from({ length: 41 }, (_, i) => 320 + i * 40);
  const extra = [...await page.evaluate(breakpoints), ...o.at.split(",").map(Number)].filter((w) => w > 320 && w < 1920);
  const widths = [...new Set([...grid, ...extra])].sort((a, b) => a - b);
  const runs = [], elements = new Map(), cut = new Map(), notes = new Set();
  let failing = null;
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
    const { failed, scroll, lines, cuts } = await page.evaluate(measure);
    for (const name of cuts) cut.set(name, { from: width, ...cut.get(name), to: width });
    for (const line of lines) {
      const [, name, span] = line.match(/^  (.+) (spans .+)$/) ?? [];
      if (name) elements.set(name, { from: width, span: `${span} at ${width}`, ...elements.get(name), to: width });
      else if (line.includes(" crosses ")) notes.add(line);
      else if (line.endsWith(" more")) notes.add("  more elements than listed: fix these and sweep again");
    }
    if (!failed) { failing = null; continue; }
    if (!failing) runs.push(failing = { from: width, worst: width, scroll });
    failing.to = width;
    if (scroll > failing.scroll) Object.assign(failing, { worst: width, scroll });
  }
  if (page.url() !== new URL(url).href) notes.add(`  landed on ${page.url()}, not the route you asked for (a login? pass --auth)`);
  if (status >= 400) notes.add(`  answered ${status}: this is an error page`);
  if (cut.size > 5) notes.add(`  ${cut.size - 5} more cut by a container`);
  await ctx.close();
  return [
    `${url}: ${runs.length ? "fails at " + runs.map((r) => `${r.from} to ${r.to} (worst ${r.worst})`).join(", ") : cut.size ? "nothing passes the edge, but a container cuts content" : "holds at every width"}`,
    ...[...elements].map(([name, e]) => `  ${name}, ${e.from} to ${e.to}: ${e.span}`),
    ...[...cut].slice(0, 5).map(([name, c]) => `  ${name}, ${c.from} to ${c.to}`), ...notes,
  ].join("\n");
}

async function sweep(o) {
  const browser = await launch(o);
  try {
    for (let i = 0; i < o.urls.length; i += 4)
      console.log((await Promise.all(o.urls.slice(i, i + 4).map((url) => sweepOne(browser, o, url).catch((e) => {
        process.exitCode = 1;
        const moved = /context was destroyed/.test(e.message);
        return `${url}: not measured, ${moved ? "the page went elsewhere while it was measured (a login? pass --auth)" : e.message.split("\n")[0]}`;
      })))).join("\n"));
  } finally { await browser.close(); }
}

async function login(o) {
  const file = path.resolve(o.auth || ".uxlab/auth.json");
  const browser = await launch(o, true);
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  await page.goto(o.urls[0]);
  console.log("Sign in in the browser window, then press Enter here.");
  await new Promise((resolve) => process.stdin.once("data", resolve));
  fs.mkdirSync(path.dirname(file), { recursive: true });
  await ctx.storageState({ path: file });
  await browser.close();
  console.log(`Saved the session to ${path.relative(process.cwd(), file)}. Keep it out of git; pass it with --auth.`);
  process.exit(0);
}

(async () => {
  const o = parse(process.argv.slice(2));
  fs.mkdirSync(o.out, { recursive: true });
  await { shots, a11y, keys, contrast, sweep, login }[o.cmd](o);
})().catch((e) => { console.error(String(e.stack || e)); process.exit(1); });
