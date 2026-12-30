"use strict";
// Read one gate's observations from stdin. Only the gate can judge coverage.
const fs = require("node:fs");
const text = (v) => typeof v === "string" && v.trim().length > 0;
const levels = ["P0", "P1", "P2", "P3"];

function consolidate(rows) {
  if (!Array.isArray(rows)) throw new Error("expected a JSON array");
  const groups = new Map();
  for (const [index, row] of rows.entries()) {
    function fail(reason) {
      throw new Error(`observation ${index + 1}: ${reason}`);
    }
    for (const key of ["cause", "owner", "source", "evidence", "fix"]) {
      if (!text(row?.[key])) fail(`missing ${key}`);
    }
    const { cause, owner, source, severity, evidence, fix, recheck } = row;
    if (!levels.includes(severity)) fail("expected P0, P1, P2 or P3");
    if (recheck !== undefined && (typeof recheck?.passed !== "boolean" || !text(recheck.evidence))) {
      fail("recheck needs a boolean passed and evidence from the rerun");
    }

    const finding = groups.get(cause) ?? { cause, owner, severity, fix, observations: [], verified: true };
    if (owner !== finding.owner || fix !== finding.fix) fail(`settle one owner and fix for ${cause}`);
    if (levels.indexOf(severity) < levels.indexOf(finding.severity)) finding.severity = severity;
    finding.observations.push({ source, evidence, recheck });
    finding.verified &&= recheck?.passed === true;
    groups.set(cause, finding);
  }
  return [...groups.values()].sort((a, b) => levels.indexOf(a.severity) - levels.indexOf(b.severity));
}

try {
  const rows = JSON.parse(fs.readFileSync(0, "utf8"));
  console.log(JSON.stringify(consolidate(rows), null, 2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
