import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I failed the CAPTCHA twice, argued with a traffic light about whether it was a bus, then clicked verify anyway.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
