// Work-from-home uniform — original one-line pajamas excuse.
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (the /output
// entry.txt location when the harness sets MAKEFUN_OUTPUT_DIR).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "These are not pajamas, they are my work-from-home uniform with built-in morale, and changing would legally count as commuting.";

// Hard checks: one line, 1-200 characters.
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry length out of range: ${entry.length} (must be 1-200)`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.cwd();
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
// Read-back verification: what landed on disk must match the entry exactly.
const readBack = readFileSync(outPath, "utf8");
if (readBack !== entry) {
  throw new Error("read-back mismatch: entry.txt differs from entry text");
}
console.log(`wrote ${outPath} (read-back verified)`);
console.log(`characters: ${entry.length}`);
