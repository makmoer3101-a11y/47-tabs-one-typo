// 47 Tabs, One Typo, a make.fun bounty entry.
// Writes exactly one line (<=200 chars) to /output/entry.txt.
// Node 22, no network, deterministic: the same line every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One typo. 47 tabs. I checked the spelling in 8 dictionaries, the grammar in 14 forums, and then I opened 25 more tabs to ask if I was the typo.";

// The gate is 1 to 200 characters; refuse to write anything outside it.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line is ${LINE.length} characters, outside the 1 to 200 gate`);
}

// Optional first argument overrides the output directory (used for local
// verification runs); the grader runs with no arguments, so it writes to /output.
const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
