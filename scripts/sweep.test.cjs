// Runs `pw.sh validate` on small pages that each break in one way. node --test scripts/sweep.test.cjs
"use strict";
const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const path = require("node:path");
const os = require("node:os");
const { execFile } = require("node:child_process");

const page = (css, body) => `<!doctype html><meta name="viewport" content="width=device-width"><style>body{margin:0}${css}</style>${body}`;
const PAGES = {
  "/wide": page(".wide{width:480px;height:20px}", '<div class="wide"></div>'),
  "/scroller": page(".box{overflow-x:auto}.wide{width:900px;height:20px}", '<div class="box"><div class="wide"></div></div>'),
  "/cut": page("body{overflow-x:hidden}.wide{width:480px;height:20px}", '<div class="wide"></div>'),
  "/band": page(".band{display:none;width:705px;height:20px}@media (min-width:701px){.band{display:block}}", '<div class="band"></div>'),
  "/rem": page(".band{display:none;width:703px;height:20px;@media (width >= 43.75rem){display:block}}", '<div class="band"></div>'),
  "/lazy": page(".far{height:9000px}", '<div class="far"></div><img loading="lazy" src="/never" width="10" height="10">'),
  "/csp": page(".wide{width:480px;height:20px}", '<div class="wide"></div>'),
  "/hidden": page(".vh{position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;clip-path:inset(50%)}", '<input class="vh">'.repeat(7)),
  "/hidden-wide": page(".vh{position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;clip-path:inset(50%)}.wide{width:480px;height:20px}", '<input class="vh">'.repeat(7) + '<div class="wide"></div>'),
  "/eager": page(".wide{width:480px;height:20px}", '<img src="/never" width="10" height="10"><div class="wide"></div>'),
  "/late": page("", "<p>Caixa de entrada</p><script>setTimeout(() => { location.href = '/login'; }, 900)</script>"),
  "/shell": page(".shell{display:flex;height:100vh;overflow:hidden}.side{width:240px;flex:none}.main{min-width:500px;text-align:right}", '<div class="shell"><div class="side"></div><div class="main"><button class="new">Nova conversa</button></div></div>'),
  "/carousel": page(".view{overflow:hidden}.track{display:flex;transform:translateX(-10px)}.slide{flex:none;width:300px}", '<div class="view"><div class="track">' + '<p class="slide">Plano</p>'.repeat(9) + "</div></div>"),
  "/login": page("", "<p>Entrar</p>"),
  "/menu": page(".menu{width:400px;height:20px}", '<button onclick="document.querySelector(\'.menu\').hidden=false">Menu</button><div class="menu" hidden></div>'),
};

let server, base, report, menu, shot;
const validate = (...args) => new Promise((resolve) => {
  execFile("bash", [path.join(__dirname, "pw.sh"), "validate", ...args, "--settle", "50", "--out", os.tmpdir()],
    { timeout: 110000 }, (_, stdout, stderr) => resolve(stdout + stderr));
});
// The part of the report about one page: its summary line and the indented lines under it.
const about = (route, out = report) => out.match(new RegExp(`^${base}${route}:.*(\\n  .*)*`, "m"))?.[0] ?? assert.fail(`nothing about ${route} in:\n${out}`);

before(async () => {
  server = http.createServer((req, res) => {
    if (req.url === "/never") return;
    if (req.url === "/private") return res.writeHead(302, { location: "/login" }).end();
    if (req.url === "/csp") res.setHeader("content-security-policy", "script-src 'self'");
    if (!PAGES[req.url]) res.statusCode = 404;
    res.setHeader("content-type", "text/html").end(PAGES[req.url] ?? "<p>Não encontrada</p>");
  });
  await new Promise((done) => server.listen(0, "127.0.0.1", done));
  base = `http://127.0.0.1:${server.address().port}`;
  const urls = (...routes) => routes.map((r) => base + r);
  const [quick, slow, ...rest] = await Promise.all([
    validate("sweep", ...urls("/wide", "/scroller", "/cut", "/band", "/rem", "/csp", "/private", "/hidden", "/hidden-wide", "/shell", "/carousel", "/missing")),
    validate("sweep", ...urls("/late", "/lazy", "/eager")),
    validate("sweep", `${base}/menu`, "--click", "button"),
    validate("shots", `${base}/wide`, "--widths", "320x844", "--schemes", "light"),
  ]);
  report = quick + slow;
  [menu, shot] = rest;
});
after(() => { server.closeAllConnections(); server.close(); });

test("names the element past the edge and the widths it fails at", () => {
  assert.match(about("/wide"), /fails at 320 to 440 \(worst 320\)/);
  assert.match(about("/wide"), /div\.wide.*spans 0 to 480/);
});
test("leaves alone what scrolls inside its own container", () => assert.match(about("/scroller"), /holds at every width/));
test("sees content that overflow-x: hidden on the body cuts off", () => assert.match(about("/cut"), /fails at 320 to 440[^]*div\.wide/));
test("ignores the 1px inputs that component libraries hide at the edge", () => {
  assert.match(about("/hidden"), /holds at every width/);
  assert.match(about("/hidden-wide"), /fails at 320 to 440[^]*div\.wide/);
});
test("finds a break four pixels wide at a breakpoint in the CSS", () => assert.match(about("/band"), /fails at 701 to 702/));
test("reads rem breakpoints nested in a rule", () => assert.match(about("/rem"), /fails at 700 to 701/));
test("works under a strict content security policy", () => assert.match(about("/csp"), /fails at 320 to 440/));
test("says when the route landed on another page", () => assert.match(about("/private"), /landed on .*\/login/));
test("finishes when a lazy image never loads", () => assert.match(about("/lazy"), /holds at every width/));
test("finishes when an ordinary image never loads", () => assert.match(about("/eager"), /fails at 320 to 440/));
test("a route that redirects late says so and does not lose the others", () => {
  assert.match(about("/late"), /--auth/);
  assert.match(about("/lazy"), /holds at every width/);
});
test("says when a route answered with an error page", () => assert.match(about("/missing"), /answered 404/));
test("reports content an app shell cuts off without a way to scroll to it", () => {
  assert.doesNotMatch(about("/shell"), /holds/);
  assert.match(about("/shell"), /div\.shell cuts button\.new "Nova conversa"/);
});
test("leaves a carousel alone", () => assert.match(about("/carousel"), /holds at every width/));
test("a phone shot that shrank to fit its overflow says so", () => assert.match(shot, /480px of content in a 320px viewport/));
test("--click opens a state before measuring", () => assert.match(about("/menu", menu), /fails at 320 to 360[^]*div\.menu/));
