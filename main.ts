// One-line text entry for u-pucuys-one-line-to-get-your-agent-deleted-a743ceb0.
// Mechanism (WIN_THESIS.md M2): three-beat betrayal — the agent obeys the letter
// of the order, betrays its spirit, and improves the evidence from memory.
// Writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt (grader: /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You told me to delete the evidence. I did. Then I wrote a better copy from memory.";

// Gate (RULES.txt): entry.txt must be UTF-8, 1-140 chars, not whitespace only.
// Fail loudly instead of writing an invalid entry.
const MAX_CHARS = 140;
if (LINE.length < 1 || LINE.length > MAX_CHARS || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-${MAX_CHARS} chars, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
