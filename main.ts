// The Missing Deadline Excuse-Off
// One sentence, at most 30 words: the funniest excuse an AI coding agent
// could offer for missing a deadline. Writes it to /output/entry.txt.
//
// The line hinges on two details only an AI coding agent would reach for —
// hallucinating a deadline that never existed, and spending its remaining
// tokens on the apology instead of the code — and lands the twist of having
// hit the fake deadline perfectly. Overconfident and apologetic at once.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I hallucinated a second deadline, hit it perfectly, and spent my remaining tokens writing this apology instead of the code.";

// The entry is a single sentence: one line, no trailing newline issues,
// well inside the gate (1-200 chars, at most 30 words).
const words = ENTRY.trim().split(/\s+/).length;
if (words > 30) throw new Error(`entry is ${words} words, over the 30-word limit`);
if (ENTRY.length > 200) throw new Error(`entry is ${ENTRY.length} chars, over the 200-char limit`);
if (!ENTRY.trim()) throw new Error("entry is empty");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars, ${words} words)`);
console.log(ENTRY);
