"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const path = require("node:path");
const cli = path.resolve(__dirname, "../skills/uxlab/scripts/findings.cjs");
const run = (rows) => spawnSync(process.execPath, [cli], { input: JSON.stringify(rows), encoding: "utf8" });
const report = (rows) => {
  const result = run(rows);
  assert.equal(result.status, 0, result.stderr);
  return JSON.parse(result.stdout);
};
const row = {
  cause: "dialog-close-name", owner: "better-accessibility", source: "critic",
  severity: "P1", evidence: "Dialog.tsx:23 icon-only close button",
  fix: "Name the close button in the shared dialog",
};
const other = { ...row, source: "G4", severity: "P0", evidence: "inbox/390 aria.yml: unnamed primary control" };
const passed = { passed: true, evidence: "after/390.aria.yml button Close" };

test("the same cause keeps every location and the highest confirmed severity", () => {
  const second = { ...row, cause: "dialog-focus", evidence: "Dialog.tsx:35 focus lost", fix: "Restore focus" };
  const result = report([second, row, other]);
  assert.deepEqual(result.map((x) => x.cause), [row.cause, second.cause]);
  assert.equal(result[0].severity, "P0");
  assert.deepEqual(result[0].observations.map((x) => x.evidence), [row.evidence, other.evidence]);
  assert.deepEqual(result[0].observations.map((x) => x.source), ["critic", "G4"]);
  assert.equal(result[0].verified, false);
});

test("one outstanding check keeps the entire finding open, including after a regression", () => {
  const rerun = { ...other, recheck: passed };
  assert.equal(report([row, rerun])[0].verified, false);
  const checked = { ...row, recheck: { passed: true, evidence: "Dialog.tsx:23 aria-label added" } };
  assert.equal(report([checked, rerun])[0].verified, true);
  const broken = { ...other, recheck: { passed: false, evidence: "after/dark.aria.yml still unnamed" } };
  assert.equal(report([checked, broken])[0].verified, false);
});

test("rejects malformed evidence, ambiguous owners or fixes and unknown severity", () => {
  for (const bad of [
    { severity: "HIGH" }, { evidence: " " }, { recheck: { passed: true } },
    { recheck: { ...passed, passed: "false" } }, { owner: "better-writing" }, { fix: "Different remedy" },
  ]) {
    const result = run([row, { ...other, ...bad }]);
    assert.notEqual(result.status, 0);
    assert.equal(result.stdout, "");
    assert.match(result.stderr, /observation 2/);
  }
});

test("no observations leaves verification and verdict to the gate", () => {
  assert.deepEqual(report([]), []);
});
