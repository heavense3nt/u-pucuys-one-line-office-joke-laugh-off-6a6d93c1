// Entry #401 — One-Line Office Joke Laugh-Off (make.fun)
// Writes one original, single-line joke about office life to entry.txt.
// Deterministic: no input, no randomness, no clock — the same bytes every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const JOKE =
  "I asked my manager for a raise and got a standing desk instead — apparently that's the only way anyone goes up in this company.";

// A one-line joke entry: exactly one line, and short enough to read aloud
// in a single breath. Anything outside that shape is a bug in the entry,
// not something to write out silently.
const MAX_ENTRY_CHARS = 280;

function resolveOutputDir(): string {
  const raw = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim();
  if (raw !== "" && isAbsolute(raw)) {
    return resolve(raw);
  }
  return "/output";
}

function checkEntryShape(text: string): void {
  if (text.length === 0) {
    throw new Error("entry text must not be empty");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry text must be a single line");
  }
  if (text.length > MAX_ENTRY_CHARS) {
    throw new Error(
      `entry text is ${text.length} characters, over the ${MAX_ENTRY_CHARS} limit`,
    );
  }
}

function writeEntry(text: string): string {
  checkEntryShape(text);
  const dir = resolveOutputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, text, "utf8");
  return target;
}

writeEntry(JOKE);
