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

test("Interfaces references ship together with their skillsctl checksums", () => {
  const { createHash } = require("node:crypto");
  const vendor = path.join(hub, "vendor");
  const { skills } = JSON.parse(read(path.join(vendor, "SOURCES.json")));
  const names = Object.keys(skills).filter((name) => skills[name].upstream?.source === "jakubkrehel/skills");
  for (const name of ["better-interface", "build-design", "explain-interface", "viewport-audit", "variant"]) {
    assert.ok(names.includes(name), name);
  }
  const revision = skills["better-interface"].upstream.commit;
  assert.match(revision, /^[0-9a-f]{40}$/);
  assert.ok(read(path.join(root, "NOTICE")).includes(revision.slice(0, 7)));
  for (const name of names) {
    const base = path.join(vendor, name);
    const meta = skills[name];
    assert.equal(meta.upstream.commit, revision, name);
    assert.equal(meta.upstream.skillPath, `skills/${name}/SKILL.md`);
    assert.ok(fs.existsSync(path.join(base, "SKILL.upstream.md")), name);
    assert.ok(!fs.existsSync(path.join(base, "SKILL.md")), name);
    // skillsctl sorts directories first and hashes paths under their upstream names.
    const hash = createHash("sha256");
    const files = fs.readdirSync(base, { recursive: true }).filter((f) => fs.statSync(path.join(base, f)).isFile());
    for (const dir of [...new Set(files.map((f) => path.dirname(f)))].sort()) {
      for (const file of files.filter((f) => path.dirname(f) === dir).sort()) {
        hash.update(file.replaceAll(path.sep, "/").replace("SKILL.upstream.md", "SKILL.md"));
        hash.update(fs.readFileSync(path.join(base, file)));
      }
    }
    assert.equal(files.length, meta.files, name);
    assert.equal(hash.digest("hex"), meta.treeSha256, name);
  }
});

const page = (name) => read(path.join(hub, "references", name + ".md"));

test("Explore separates component variants, screen directions and supplied designs", () => {
  const entry = read(path.join(hub, "SKILL.md"));
  const direction = page("direction");
  const component = direction.split("## Component variants")[1]?.split("\n## ")[0];
  assert.ok(component, "component exploration has its own scope");
  assert.ok(entry.split("**Explore**:").at(-1).includes("Component variants"));
  for (const link of ["vendor/variant/SKILL.upstream.md", "vendor/variant/picker.md"]) {
    assert.ok(component.includes(link), link);
  }
  assert.ok(page("toolchain").includes("vendor/variant/"));
  assert.ok(component.includes("__variant") && component.includes("harden"));
  assert.ok(direction.includes("vendor/prototype-picker/SKILL.upstream.md"));
  assert.ok(direction.includes("uxlab/recipes/from-design"));
});

test("the critique uses just the lenses, then returns evidence to one gate", () => {
  const critique = page("direction").split("## 6. Critique")[1].split("## 7.")[0];
  const relay = page("improve");
  assert.ok(critique.includes("lenses 3–6 only"));
  assert.ok(relay.includes("return to the caller"));
  assert.ok(relay.includes("harden") && relay.includes("ship"));
  const gate = page("gate");
  for (const ref of ["vendor/better-interface/SKILL.upstream.md", "vendor/better-interface/review-format.md", "scripts/findings.cjs"]) {
    assert.ok(gate.includes(ref) && fs.existsSync(path.join(hub, ref)), ref);
  }
  assert.ok(gate.includes("Não verificado") && gate.includes("Parcial"));
});

test("the critic and inline grading resolve the same bundled comparison protocol", () => {
  const critic = read(path.join(root, "agents/critic.md"));
  for (const ref of ["references-and-sectors/reference-intelligence/comparison-protocol", "visual-design/visual-design-mastery/visual-scoring-framework"]) {
    const [domain, ...parts] = ref.split("/");
    assert.ok(fs.existsSync(path.join(root, "skills", domain, "references", parts.join("/") + ".md")));
    assert.ok(critic.includes(ref) && page("recipes/grade").includes(ref), ref);
  }
});
