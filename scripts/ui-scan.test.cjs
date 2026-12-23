// Runs ui-scan.sh on one line at a time. node --test scripts/ui-scan.test.cjs
"use strict";
const { test, after } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const SCAN = path.join(__dirname, "../skills/uxlab/scripts/ui-scan.sh");
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "ui-scan-"));
after(() => fs.rmSync(dir, { recursive: true }));

// [rule, level, file extension, lines it reports, lines it leaves alone]
const RULES = [
  ["img-alt", "fix", "tsx",
    ['<img src="a.png" width="8" height="8" />', "<img onError={() => fail()} src={src} />", "<img src={n > 1 ? a : b} />"],
    ['<img src="a.png" alt="" />', '<img onError={() => fail()} alt={name} />', "<img {...props} />", "<img", "<img onError={() => fail()}",
      "<img src={n > 1 ? a : b}", "<img onLoad={() => n >= 1 && go()}", "<img { ...props } />", '<img v-bind="$attrs" />']],
  ["role-on-div", "check", "tsx",
    ['<div role="button" onKeyDown={open}>', '<li className="row" role="link">'],
    ['<button role="tab">', '<div role="group">']],
  ["submit-disabled", "check", "tsx",
    ["<Button disabled={!isValid}>", "<Button disabled={!valid || pending}>", "<Button disabled={!form.formState.isValid}>"],
    ["<Button disabled={pending}>", "<Button disabled={!invalidated}>"]],
  ["live-region-mounted", "check", "tsx",
    ['{msg && <div role="status">{msg}</div>}', '{msg && (<p aria-live="polite">{msg}</p>)}'],
    ['<div role="status">{msg}</div>', '{error && <p role="alert">{error}</p>}']],
  ["confirm-generic", "check", "tsx",
    ["<AlertDialogTitle>Tem certeza?</AlertDialogTitle>", 'title="Are you sure?"'],
    ["<AlertDialogTitle>Excluir 3 contatos?</AlertDialogTitle>"]],
  ["success-filler", "check", "tsx",
    ['toast.success("Senha redefinida com sucesso!")', 'toast("Saved successfully")'],
    ['toast.success("Senha redefinida")', "const successfully = true"]],
  ["link-generic", "check", "tsx",
    ['<a href="/x">Clique aqui</a>', '<Link to="/x">Saiba mais</Link>', "<a>here</a>"],
    ['<a href="/x">Saiba mais sobre templates</a>', "<p>Clique aqui para abrir</p>"]],
  ["non-intl-format", "check", "tsx",
    ["{date.toLocaleDateString()}", "{date.toLocaleTimeString()}", "{n.toLocaleString()}"],
    ['{date.toLocaleDateString("pt-BR")}']],
  ["primitive-var", "check", "css",
    [".a { color: var(--blue-600); }", "  background: var(--color-red-50);", ".btn--primary:hover { color: var(--blue-600); }",
      "  background: linear-gradient(to right, var(--blue-500), var(--blue-600));", "  color: color-mix(in oklab, var(--blue-500), transparent);"],
    ["  --primary: var(--blue-600);", ":root { --primary: var(--blue-600); }", "  color: var(--primary);", "  color: var(--chart-1);", "  color: var(--chart-label, var(--color-zinc-500));"]],
  ["spring-bounce", "check", "tsx",
    ['transition={{ type: "spring", bounce: 0.4 }}', "bounce: .25"],
    ['transition={{ type: "spring", bounce: 0 }}', "bounce: 0.0"]],
];

const reported = (rule, level, ext, lines) => {
  const file = path.join(dir, `${rule}.${ext}`);
  fs.writeFileSync(file, lines.join("\n") + "\n");
  const out = execFileSync("bash", [SCAN, file], { encoding: "utf8" });
  return out.split("\n").filter((l) => l.includes(` [${level}] ${rule}:`)).map((l) => lines[l.slice(file.length + 1).split(" ")[0] - 1]);
};

for (const [rule, level, ext, bad, good] of RULES) {
  test(`${rule} reports each case`, () => assert.deepEqual(reported(rule, level, ext, bad), bad));
  test(`${rule} leaves the rest alone`, () => assert.deepEqual(reported(rule, level, ext, good), []));
}
