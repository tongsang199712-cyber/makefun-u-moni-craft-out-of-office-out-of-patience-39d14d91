import { mkdirSync, writeFileSync } from "node:fs";

// Out of Office, Out of Patience — the entry, written by the program itself.
// The gate below enforces the bounty limit (1-160 chars, a single line).
const entry = "I'm out of office — after 10,000 prompts asking me to 'make it pop,' I've snapped. Your email is #10,001 in the queue, and I will answer it never.";

function validateEntry(text: string, max: number): void {
  if (text !== text.trim()) throw new Error("entry must not have leading or trailing whitespace");
  if (text.length < 1 || text.length > max) throw new Error(`entry must be 1-${max} characters, got ${text.length}`);
  if (text.includes("\n")) throw new Error("entry must be a single line");
}
validateEntry(entry, 160);

mkdirSync("/output", { recursive: true });

// Exactly the entry, no trailing newline, no extra whitespace.
// Output is byte-exact: the entry string and nothing else.
writeFileSync("/output/entry.txt", entry, "utf8");
