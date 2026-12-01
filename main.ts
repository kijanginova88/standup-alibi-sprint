import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Standup Alibi Sprint entry: read the one-line excuse from entry.txt
// and write it to /output/entry.txt for the judge.
const here = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(here, "entry.txt"), "utf8").trim();

if (line.length < 1 || line.length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${line.length}`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Verify the round-trip: what the judge reads is exactly the line.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== line) {
  throw new Error("round-trip verification failed: /output/entry.txt differs from entry.txt");
}
console.log(`Wrote ${line.length} characters to /output/entry.txt`);
