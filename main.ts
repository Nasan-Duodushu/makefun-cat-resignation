// The Cat's One-Line Resignation — formal, at most 25 words.
// Angle: a job description the cat never agreed to, and the one
// unsolved case (the red dot) pinned on management.

import { mkdirSync, writeFileSync } from "node:fs";

const duties = ["alarm clock", "therapist", "lap warmer"];
const letter =
  `Effective immediately, I resign as your ${duties.join(", ")}; ` +
  "the red dot remains at large, and management is to blame.";

const words = letter.split(/\s+/).length;
if (words > 25) throw new Error(`too many words: ${words}`);
if (letter.length > 200) throw new Error(`too long: ${letter.length}`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", letter, "utf8");
console.log(words, "words", letter.length, "chars", letter);
