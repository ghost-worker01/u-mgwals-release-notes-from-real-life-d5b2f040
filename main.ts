// Release Notes From Real Life — entry program (program/v1).
// Writes one brutally honest changelog line (<=160 chars) to /output/entry.txt.
// SPDX-License-Identifier: MIT

import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 160;

// Final entry line: a kitchen-drawer audit of the Tupperware lid mismatch.
// Concrete objects (drawer, Tupperware), concrete numbers (23 vs 0),
// flat release-note tone, and the punch — WONTFIX — lands last.
const ENTRY =
  "v1.4.0 \u2014 Kitchen drawer audit: 23 Tupperware containers, 0 matching lids. Mismatch marked WONTFIX.";

// Gate check: 1-160 chars, UTF-8 text, not whitespace only.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > MAX_CHARS) {
  throw new Error(`entry length ${chars.length} chars, must be 1-${MAX_CHARS}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be whitespace only");
}
Buffer.from(ENTRY, "utf8"); // throws on invalid UTF-8 handling

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${chars.length} chars)`);
