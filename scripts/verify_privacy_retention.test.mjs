import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

test("PRIVACY_RETENTION.md matches claim-links storage keys and 90-day TTL", () => {
  const md = fs.readFileSync("docs/PRIVACY_RETENTION.md", "utf8");
  const idx = fs.readFileSync("lib/claim-links/index.ts", "utf8");
  assert.ok(md.includes("kinlock.claimLinks.v1") && idx.includes("kinlock.claimLinks.v1"));
  assert.ok(md.includes("kinlock.pendingSubmissions.v1") && idx.includes("kinlock.pendingSubmissions.v1"));
  assert.ok(md.includes("90 days") && idx.includes("90 * 24 * 60 * 60 * 1000"));
});
