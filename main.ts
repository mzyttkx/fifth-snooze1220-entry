import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Joke construction: the alarm clock as a tired scorekeeper — blanket
// winning, cold floor waiting, and the 9 a.m. meeting about to meet
// the pajamas. Specific details, escalating consequence.
const line =
  "Fifth snooze. Your blanket is winning, the floor is cold, and that 9 a.m. meeting is about to meet your pajamas.";
if (line.length >= 140) throw new Error(`line too long: ${line.length}`);

const outputDir =
  process.env.OUTPUT_DIR || process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n");
console.log(line);
