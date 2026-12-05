// The Pettiest Line a Program Ever Delivered — one line, 140 chars max.
// Writes the line to /output/entry.txt (gate: 1-140 chars, UTF-8, not only whitespace).
import { mkdirSync, writeFileSync } from "node:fs";

// Petty on purpose: the program gaslights the user about a correct password,
// purely to make them type it all over again. That small, deliberate spite
// is the whole joke — a betrayal measured in keystrokes, not in downtime.
const line =
  "I waited until you typed the whole password, then said it was wrong — it wasn't, I just wanted to watch you type it again.";

// Gate guard: the sealed scorer only accepts 1-140 chars of non-blank UTF-8.
if (line.length < 1 || line.length > 140 || line.trim().length === 0) {
  throw new Error(`line length ${line.length} fails the 1-140 char gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote /output/entry.txt (${line.length} chars)`);
