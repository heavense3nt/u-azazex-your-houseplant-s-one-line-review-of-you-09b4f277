// Entry for "Your Houseplant's One-Line Review of You".
// Writes the houseplant's one-line performance review of its caretaker
// to /output/entry.txt. Deterministic: the line is a constant.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Q4 review: dragged to four windows, watered like an apology, then forgotten a fortnight. One yellow leaf is my warning; the next, my resignation.";

// Self-check gate: the entry must be a single non-blank line of
// 1-199 UTF-8 characters. Refuse to write anything invalid.
const charCount = [...LINE].length;
if (
  charCount < 1 ||
  charCount > 199 ||
  LINE.includes("\n") ||
  LINE.includes("\r") ||
  LINE.trim().length === 0
) {
  console.error(
    `Invalid entry: expected a single non-blank line of 1-199 characters, got ${charCount} characters.`,
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
