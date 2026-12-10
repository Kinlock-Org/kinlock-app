import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

test("package.json overrides ws >=7.5.14 and pins safe next", () => {
  const pkg = JSON.parse(fs.readFileSync("package.json", "utf8"));
  assert.equal(pkg.pnpm?.overrides?.ws, ">=7.5.14");
  assert.notEqual(pkg.dependencies?.next, "16.3.8");
});

test("malware-scan workflow enforces pnpm audit --audit-level=high", () => {
  const wf = fs.readFileSync(".github/workflows/malware-scan.yml", "utf8");
  assert.match(wf, /pnpm audit --audit-level=high/);
});
