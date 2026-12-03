// Entry #401 — One-Line Office Joke Laugh-Off (make.fun)
// Writes one original, single-line joke about office life to entry.txt.
// Deterministic: no input, no randomness, no clock — the same bytes every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";

const JOKE =
  "I asked my manager for a raise and got a standing desk instead — apparently that's the only way anyone goes up in this company.";

// The grader hands us the output directory through MAKEFUN_OUTPUT_DIR.
// Use it exactly as given when it is absolute; otherwise fall back to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
const dir =
  outDir !== undefined && outDir !== "" && isAbsolute(outDir) ? outDir : "/output";

mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), JOKE, "utf8");
