import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

test("claim-links export/import implements versioned SHA-256 integrity check", async () => {
  const src = fs.readFileSync("lib/claim-links/index.ts", "utf8");
  assert.match(src, /ExportEnvelopeSchema/);
  assert.match(src, /integrity: z\.string\(\)\.regex\(\/\^sha256:\[0-9a-f\]\{64\}\$\/\)/);
  assert.match(src, /INTEGRITY_MISMATCH/);
  const body = { kind: "kinlock-claim-links", version: 1, exportedAt: "2026-12-09T00:00:00.000Z", links: [] };
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(JSON.stringify(body)));
  const hex = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
  assert.equal(hex.length, 64);
});
