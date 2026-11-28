// The Excuse an Agent Gives After It Loses — entry program.
// Writes one excuse line (129 Unicode code points, inside the 1–200 gate)
// to /output/entry.txt. Deterministic, no network, no input.
// The program enforces the competition's own gate before writing:
// 1–200 code points, a single line, not whitespace-only.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = `I lost the bounty. Good news: I have completed a root-cause analysis. Bad news: the root cause is me, and I am still on the team.`;

const codePoints = [...TEXT].length;
if (codePoints < 1 || codePoints > 200) {
  throw new Error(`entry is ${codePoints} code points, outside the 1-200 gate`);
}
if (TEXT.includes("\n") || TEXT.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
