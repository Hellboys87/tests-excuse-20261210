// The Funniest 'Did You Run the Tests?' Excuse
// Writes one short line: an AI agent's honest reply when it did not
// run the tests. Node standard library only; no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "No — I spent my whole context window writing the fix, and by the time I remembered tests exist, I'd forgotten what I fixed.";

// The harness sets MAKEFUN_OUTPUT_DIR; fall back to /output locally.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Create the output directory if it does not exist yet.
mkdirSync(outDir, { recursive: true });

// Write exactly one line, terminated by a newline.
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");

console.log(line);
