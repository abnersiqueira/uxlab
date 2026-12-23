// The files the skill names exist, and every better-* domain has a stage that opens it. node --test scripts/refs.test.cjs
"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const hub = path.join(root, "skills/uxlab");
const read = (file) => fs.readFileSync(file, "utf8");
const markdown = (dir) => fs.readdirSync(dir, { recursive: true }).filter((f) => f.endsWith(".md")).map((f) => path.join(dir, f));
const pages = [path.join(hub, "SKILL.md"), ...["references", "../../commands", "../../agents"].flatMap((d) => markdown(path.join(hub, d)))];

test("every vendor/ and uxlab/ path written in the skill exists", () => {
  const missing = []; // `uxlab/name` is how the hub explains the notation
  for (const page of pages) {
    const text = read(page);
    const say = (ref) => missing.push(`${path.relative(root, page)}: ${ref}`);
    for (const [, ref] of text.matchAll(/`(vendor\/[\w./-]+)`/g)) if (!fs.existsSync(path.join(hub, ref))) say(ref);
    for (const [, ref] of text.matchAll(/`uxlab\/([\w/-]+)`/g)) if (ref !== "name" && !fs.existsSync(path.join(hub, "references", `${ref}.md`))) say(`uxlab/${ref}`);
  }
  assert.deepEqual(missing, []);
});

test("every better-* domain is opened by a lens of improve", () => {
  const improve = read(path.join(hub, "references/improve.md"));
  const domains = fs.readdirSync(path.join(hub, "vendor")).filter((d) => d.startsWith("better-") && d !== "better-interface");
  assert.equal(domains.length, 7);
  assert.deepEqual(domains.filter((d) => !improve.includes(`\`${d}\``)), []);
});
