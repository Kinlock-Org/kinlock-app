import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

test("DISASTER_RECOVERY.md covers all 4 recovery paths and core invariants", () => {
  const md = fs.readFileSync("docs/DISASTER_RECOVERY.md", "utf8");
  for (const heading of ["PostgreSQL Database Restore", "Indexer Rebuild From Chain", "Web App", "Contract Redeploy Decision Points"]) {
    assert.ok(md.includes(heading), `missing section: ${heading}`);
  }
  assert.match(md, /Chain is truth/i);
  assert.match(md, /no privileged path to locked funds/i);
});
