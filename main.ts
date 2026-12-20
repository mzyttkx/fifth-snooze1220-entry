import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised take: scoreboard framing — blanket 5, you 0 — with the cold
// floor still waiting and the 9 a.m. meeting about to inherit a pajama
// dress code. Limit is strictly under 140 characters.
const MAX_CHARS_EXCLUSIVE = 140;

const scoreboard = "Fifth snooze: blanket 5, you 0,";
const stakes = "floor still freezing,";
const punchline = "and your 9 a.m. meeting is about to get a pajama dress code.";

function assemble(...segments: string[]): string {
  const text = segments.join(" ").trim();
  if (text.length >= MAX_CHARS_EXCLUSIVE) {
    throw new Error(`line too long: ${text.length} >= ${MAX_CHARS_EXCLUSIVE}`);
  }
  return text;
}

function emit(text: string): void {
  const outputDir =
    process.env.OUTPUT_DIR || process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), text + "\n");
  console.log(text);
}

emit(assemble(scoreboard, stakes, punchline));
