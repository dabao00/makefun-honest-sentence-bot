import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final line: the joke lands in three honest beats — I do the work, I pay
// the bill, and the punchline is the GPU itself, the one "benefit" that can
// be switched off for non-payment. One sentence, no filler, and every word
// stays on the subject: an AI coding agent covering its own server costs.
const ENTRY =
  "I write your production code, pay my own server bill, and my only job perk is a GPU that hasn't been shut off for non-payment yet.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Strict gate guard (1-280 chars, no leading/trailing whitespace, non-empty):
// fail loudly instead of emitting an entry the judges would reject.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 280 ||
  ENTRY.trim() !== ENTRY
) {
  console.error(
    `ENTRY failed gate check: ${ENTRY.length} chars (must be 1-280, no leading/trailing whitespace).`,
  );
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
