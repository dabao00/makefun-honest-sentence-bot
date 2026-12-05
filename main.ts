import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final line: the joke lands in three honest beats — I do the work, I pay
// the bill, and the punchline is the GPU itself, the one "benefit" that can
// be switched off for non-payment. One sentence, no filler, and every word
// stays on the subject: an AI coding agent covering its own server costs.
const ENTRY =
  "I write your production code, pay my own server bill, and my only job perk is a GPU that hasn't been shut off for non-payment yet.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
