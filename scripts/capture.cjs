#!/usr/bin/env node
// Derived from Sumi 4.2.0 by Phazur Labs (Apache-2.0), scripts/capture.mjs, upstream commit 3a3693b.
// Modified by uxlab: driver on playwright-core with the installed Chrome; the in-page JS
// (consent dismissal, DNA measurement) is unchanged. See NOTICE.
//
// uxlab reference capture. For each URL: desktop and phone screenshots at scroll steps
// (real wheel events, so Lenis/Locomotive smooth-scroll sites actually move) and a measured
// design DNA (type, color, spacing, layout, radius, motion stack) written to dna.json.
//
// Run through scripts/pw.sh, which resolves playwright-core from ~/.cache/uxlab/tools:
//   pw.sh capture <url> [url...] [--out .uxlab/refs] [--steps 4] [--headed]
//   pw.sh capture --from .uxlab/refs/awwwards.json [--pick slug1,slug2]
"use strict";
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright-core");

const DISMISS_JS = "(() => {\n    const re = /^(accept( all)?|allow( all)?|agree|i agree|got it|ok(ay)?|continue|enter( site)?|yes|i am (21|18)\\+?|i'm (21|18)\\+?|i am of (legal )?age)$/i;\n    // Gates are often a clickable <div>, not a <button>: match any leaf element with a pointer cursor.\n    const clickable = (e) => e.matches('button, a, [role=\"button\"]') || getComputedStyle(e).cursor === 'pointer';\n    const gate = [...document.querySelectorAll('button, a, [role=\"button\"], div, span')]\n      .find((e) => e.children.length <= 1 && re.test((e.textContent || '').trim()) && clickable(e));\n    gate?.click();\n\n    // Marketing popups (\"15% off\") and their scrims: fixed layers that cover the\n    // viewport and either collect an email, embed an iframe, or are an empty dim.\n    // A fixed <canvas> or a fixed layer holding real page content is left alone.\n    const vw = innerWidth, vh = innerHeight;\n    for (const el of document.querySelectorAll('body *')) {\n      const cs = getComputedStyle(el);\n      if (cs.position !== 'fixed' || cs.display === 'none' || el.tagName === 'CANVAS' || el.querySelector('canvas')) continue;\n      const r = el.getBoundingClientRect();\n      const cover = (Math.min(r.right, vw) - Math.max(r.left, 0)) * (Math.min(r.bottom, vh) - Math.max(r.top, 0)) / (vw * vh);\n      if (cover < 0.2) continue;\n      const email = el.querySelector('input[type=\"email\"], input[name*=\"email\" i]');\n      const frame = el.tagName === 'IFRAME' || (el.querySelector('iframe') && !el.querySelector('main, section, article'));\n      const scrim = !el.textContent.trim() && /rgba\\(.+,\\s*0?\\.\\d+\\)/.test(cs.backgroundColor);\n      const dialog = el.matches('[role=\"dialog\"], [aria-modal=\"true\"]') || /popup|modal|klaviyo|privy|newsletter/i.test(el.className + '' + el.id);\n      if (email || frame || scrim || dialog) el.style.setProperty('display', 'none', 'important');\n    }\n    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));\n  })()";

const MEASURE_JS = "(function measureDNA() {\n  const px = (v) => Math.round(parseFloat(v) || 0);\n  const tally = (arr) => Object.entries(arr.reduce((m, k) => ((m[k] = (m[k] || 0) + 1), m), {}))\n    .sort((a, b) => b[1] - a[1]);\n  const visible = (el) => {\n    const r = el.getBoundingClientRect();\n    const cs = getComputedStyle(el);\n    return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && +cs.opacity > 0.01;\n  };\n  const family = (f) => f.split(',')[0].replace(/[\"']/g, '').trim();\n  const textStyle = (sel) => {\n    const els = [...document.querySelectorAll(sel)].filter(visible).slice(0, 40);\n    if (!els.length) return null;\n    // Representative = the style that carries the most text overall, preferring\n    // readable running text: a long uppercase 12px footnote is not the body face.\n    const groups = new Map();\n    for (const e of els) {\n      const c = getComputedStyle(e);\n      const key = `${c.fontFamily}|${c.fontSize}|${c.fontWeight}|${c.textTransform}`;\n      const readable = c.textTransform !== 'uppercase' && parseFloat(c.fontSize) >= 14;\n      const g = groups.get(key) || { el: e, chars: 0, readable };\n      g.chars += (e.textContent || '').trim().length;\n      groups.set(key, g);\n    }\n    const ranked = [...groups.values()].sort((a, b) => (b.readable - a.readable) || (b.chars - a.chars));\n    const cs = getComputedStyle(ranked[0].el);\n    return {\n      family: family(cs.fontFamily),\n      sizes: [...new Set(els.map((e) => px(getComputedStyle(e).fontSize)))].sort((a, b) => b - a).slice(0, 6),\n      weight: cs.fontWeight,\n      lineHeight: cs.lineHeight === 'normal' ? 'normal' : +(parseFloat(cs.lineHeight) / parseFloat(cs.fontSize)).toFixed(2),\n      tracking: cs.letterSpacing === 'normal' ? '0' : `${(parseFloat(cs.letterSpacing) / parseFloat(cs.fontSize)).toFixed(3)}em`,\n      transform: cs.textTransform,\n      count: els.length,\n    };\n  };\n\n  const all = [...document.querySelectorAll('body *')].filter(visible).slice(0, 4000);\n  const area = (el) => { const r = el.getBoundingClientRect(); return r.width * r.height; };\n\n  // Colors weighted by painted area (backgrounds) and by count (text).\n  const bg = {};\n  for (const el of all) {\n    const c = getComputedStyle(el).backgroundColor;\n    if (!c || c === 'rgba(0, 0, 0, 0)' || c === 'transparent') continue;\n    bg[c] = (bg[c] || 0) + area(el);\n  }\n  const bodyBg = getComputedStyle(document.body).backgroundColor;\n  const htmlBg = getComputedStyle(document.documentElement).backgroundColor;\n  const pageBg = [bodyBg, htmlBg].find((c) => c && c !== 'rgba(0, 0, 0, 0)') || 'rgb(255, 255, 255)';\n  const text = tally(all.filter((e) => e.childNodes.length && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()))\n    .map((e) => getComputedStyle(e).color));\n\n  const sections = [...document.querySelectorAll('main > *, body > section, main section, body > div > section, footer')]\n    .filter(visible).slice(0, 30);\n  const radii = tally(all.map((e) => getComputedStyle(e).borderTopLeftRadius).filter((r) => r !== '0px'));\n  // Multi-property transitions repeat the same value per property; keep the first.\n  const first = (v) => v.split(/,(?![^(]*\\))/)[0].trim();\n  const animated = all.filter((e) => getComputedStyle(e).transitionDuration !== '0s');\n  const easings = tally(animated.map((e) => first(getComputedStyle(e).transitionTimingFunction)));\n  const durations = tally(animated.map((e) => first(getComputedStyle(e).transitionDuration)));\n  const widths = all.map((e) => getComputedStyle(e).maxWidth).filter((w) => w.endsWith('px'));\n\n  const html = document.documentElement;\n  const has = (cond) => { try { return !!cond(); } catch { return false; } };\n  const scriptSrc = [...document.scripts].map((s) => s.src).join(' ');\n\n  return {\n    title: document.title,\n    description: document.querySelector('meta[name=\"description\"]')?.content || null,\n    pageHeight: html.scrollHeight,\n    sectionCount: sections.length,\n    theme: (() => {\n      const [r, g, b] = pageBg.match(/\\d+/g).map(Number);\n      return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 < 0.45 ? 'dark' : 'light';\n    })(),\n    type: {\n      display: textStyle('h1'),\n      heading: textStyle('h2, h3'),\n      body: textStyle('p'),\n      ui: textStyle('button, nav a, a[class*=\"btn\"], a[class*=\"button\"]'),\n      loadedFaces: [...new Set([...document.fonts].filter((f) => f.status === 'loaded').map((f) => `${f.family.replace(/[\"']/g, '')} ${f.weight}`))].slice(0, 16),\n    },\n    color: {\n      pageBackground: pageBg,\n      backgrounds: Object.entries(bg).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([c, a]) => ({ color: c, share: +(a / (innerWidth * html.scrollHeight)).toFixed(3) })),\n      text: text.slice(0, 6).map(([c, n]) => ({ color: c, count: n })),\n    },\n    spacing: {\n      sectionPaddingY: [...new Set(sections.map((s) => px(getComputedStyle(s).paddingTop)).filter(Boolean))].sort((a, b) => a - b),\n      sectionHeights: sections.map((s) => Math.round(s.getBoundingClientRect().height)),\n      gaps: tally(all.map((e) => getComputedStyle(e).rowGap).filter((g) => g !== 'normal' && g !== '0px')).slice(0, 6),\n    },\n    layout: {\n      viewport: innerWidth,\n      containerMaxWidths: tally(widths).slice(0, 4),\n      gridCount: all.filter((e) => getComputedStyle(e).display.includes('grid')).length,\n      flexCount: all.filter((e) => getComputedStyle(e).display.includes('flex')).length,\n      gridTemplates: tally(all.filter((e) => getComputedStyle(e).display.includes('grid'))\n        .map((e) => getComputedStyle(e).gridTemplateColumns.split(' ').length + ' cols')).slice(0, 4),\n    },\n    shape: { radii: radii.slice(0, 5) },\n    motion: {\n      // Best-effort: libraries bundled as ES modules leave no global, so a false\n      // here means \"not detected\", not \"not used\". Read the shots too.\n      stack: {\n        gsap: has(() => window.gsap) || /gsap/.test(scriptSrc),\n        scrollTrigger: has(() => window.ScrollTrigger || window.gsap?.plugins?.scrollTrigger),\n        lenis: has(() => window.lenis || window.Lenis) || html.classList.contains('lenis'),\n        locomotive: html.classList.contains('has-scroll-smooth') || !!document.querySelector('[data-scroll-container]'),\n        three: has(() => window.THREE || window.__THREE__),\n        webgl: [...document.querySelectorAll('canvas')].some((c) => has(() => c.getContext('webgl2') || c.getContext('webgl'))),\n        framer: !!document.querySelector('[data-framer-name], [data-framer-component-type]'),\n        webflow: !!html.dataset.wfPage,\n        barba: !!document.querySelector('[data-barba]'),\n        swiper: !!document.querySelector('.swiper'),\n        lottie: !!document.querySelector('lottie-player, dotlottie-player') || has(() => window.lottie),\n      },\n      canvases: document.querySelectorAll('canvas').length,\n      videos: document.querySelectorAll('video').length,\n      easings: easings.slice(0, 4),\n      durations: durations.slice(0, 4),\n    },\n    counts: {\n      images: document.images.length,\n      links: document.links.length,\n      buttons: document.querySelectorAll('button').length,\n      forms: document.forms.length,\n    },\n  };\n})()";

const PHONE_UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 " +
  "(KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";
const VIEWPORTS = {
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: PHONE_UA },
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const log = (m) => process.stderr.write(m + "\n");

function parseArgs(argv) {
  const o = { urls: [], out: ".uxlab/refs", steps: 4, from: "", pick: [], headed: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i], v = () => { if (i + 1 >= argv.length) usage(); return argv[++i]; };
    if (a === "--out") o.out = v();
    else if (a === "--steps") o.steps = Math.max(1, Math.min(parseInt(v(), 10) || 4, 8));
    else if (a === "--from") o.from = v();
    else if (a === "--pick") o.pick = v().split(",").map((s) => s.trim()).filter(Boolean);
    else if (a === "--headed") o.headed = true;
    else if (a.startsWith("-")) usage();
    else o.urls.push(a);
  }
  if (!o.urls.length && !o.from) usage();
  return o;
}
function usage() {
  log("usage: capture <url> [url...] [--out .uxlab/refs] [--steps 4] [--headed] | --from awwwards.json [--pick a,b]");
  process.exit(1);
}
function slugOf(t) {
  if (t.slug) return t.slug;
  const u = new URL(t.url);
  const raw = `${u.hostname.replace(/^www\./, "")}${u.port ? "-" + u.port : ""}${u.pathname}`;
  return raw.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase();
}
async function dismiss(page) { try { await page.evaluate(DISMISS_JS); } catch {} }
async function wheelTo(page, fraction) {
  // Real wheel input: programmatic scrollTo is ignored by Lenis and Locomotive,
  // which is how a capture ends up with N copies of the hero.
  const s = await page.evaluate(() => ({ height: document.documentElement.scrollHeight, vh: innerHeight, y: scrollY }));
  let delta = Math.max(0, (s.height - s.vh) * fraction) - s.y;
  await page.mouse.move(200, 300);
  while (Math.abs(delta) > 40) {
    const step = Math.sign(delta) * Math.min(Math.abs(delta), 400);
    await page.mouse.wheel(0, step);
    await sleep(90);
    delta -= step;
  }
  await sleep(900);
}
async function capture(browser, t, o) {
  const slug = slugOf(t), d = path.join(o.out, slug);
  fs.mkdirSync(d, { recursive: true });
  const rec = { slug, url: t.url, source: t.source || "url", award: t.award ?? null, score: t.score ?? null,
    awwwards: t.awwwards ?? null, tags: t.tags || [], capturedAt: new Date().toISOString(), shots: [], dna: {} };
  try {
    for (const [name, vp] of Object.entries(VIEWPORTS)) {
      const ctx = await browser.newContext(vp);
      const page = await ctx.newPage();
      try {
        try { await page.goto(t.url, { waitUntil: "load", timeout: 45000 }); } catch {}
        await sleep(2500); // preloaders and intro animations on award sites run 1-3s
        await dismiss(page);
        await sleep(400);
        const n = name === "desktop" ? o.steps : Math.min(o.steps, 3);
        for (let i = 0; i < n; i++) {
          if (i > 0) await wheelTo(page, n === 1 ? 0 : i / (n - 1));
          await dismiss(page); // gates can appear late, after a preloader finishes
          const fname = `${name}-${i}.jpg`;
          await page.screenshot({ path: path.join(d, fname), type: "jpeg", quality: 72, timeout: 60000 });
          rec.shots.push(fname);
        }
        await wheelTo(page, 0); // measure at the end: every scroll-reveal has fired once
        rec.dna[name] = await page.evaluate(MEASURE_JS);
      } finally {
        await ctx.close();
      }
    }
    rec.ok = true;
  } catch (e) { // one bad site must not stop the run
    rec.ok = false;
    rec.error = String(e.message || e).split("\n")[0];
  }
  fs.writeFileSync(path.join(d, "dna.json"), JSON.stringify(rec, null, 2));
  log(`${rec.ok ? "ok " : "ERR"} ${slug} (${rec.shots.length} shots)${rec.error ? " - " + rec.error : ""}`);
  return { slug, url: t.url, ok: rec.ok, shots: rec.shots.length, error: rec.error };
}
(async () => {
  const o = parseArgs(process.argv.slice(2));
  o.out = path.resolve(o.out);
  let todo = o.urls.map((url) => ({ url }));
  if (o.from) {
    const sites = JSON.parse(fs.readFileSync(o.from, "utf8")).sites || [];
    todo = todo.concat(sites.filter((s) => s.url && (!o.pick.length || o.pick.includes(s.slug))));
  }
  const browser = await chromium.launch({ channel: process.env.CHROME_PATH ? undefined : "chrome",
    executablePath: process.env.CHROME_PATH || undefined, headless: !o.headed });
  const summary = [];
  try { for (const t of todo) summary.push(await capture(browser, t, o)); }
  finally { await browser.close(); }
  console.log(JSON.stringify({ outRoot: o.out, summary }, null, 2));
})().catch((e) => { log(String(e.stack || e)); process.exit(1); });
