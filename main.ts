import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const MAX_CHARS = 250;
const MAX_WORDS = 25;

const line =
  "I failed the CAPTCHA twice, argued with a traffic light about whether it was a bus, then clicked verify anyway.";

if (line.length < 1 || line.length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${line.length}`);
}
const words = line.trim().split(/\s+/).length;
if (words > MAX_WORDS) {
  throw new Error(`entry must be at most ${MAX_WORDS} words, got ${words}`);
}

const expected = line + "\n";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", expected, "utf8");

// Read back and confirm the file round-trips byte-identically.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== expected) {
  throw new Error("entry.txt read-back does not match the intended entry");
}
