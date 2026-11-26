// The Internet in One Word — writes one word to /output/entry.txt
// Gate: 10 chars (max 30), a single word, no trailing newline.
// Twist: the whole internet, distilled to its defining activity.
import { mkdirSync, writeFileSync } from "node:fs";

const PARTS = [
  "doo",
  "m",
  "scr",
  "ol",
  "l",
];

const WORD = PARTS.join("");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
