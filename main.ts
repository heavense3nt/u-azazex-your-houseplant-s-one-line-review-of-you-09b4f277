// Entry for "Your Houseplant's One-Line Review of You".
// Writes the houseplant's one-line performance review of its caretaker
// to /output/entry.txt. Deterministic: the line is a constant.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Q4 review: dragged to four windows, watered like an apology, then forgotten a fortnight. One yellow leaf is my warning; the next, my resignation.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
