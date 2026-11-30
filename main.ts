// Pets Complain: One Line, One Laugh
// Writes a single complaint, in a dog's voice, to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You said 'car ride,' not 'the vet, where a stranger touches my butt and calls it a checkup.'";

// The gate only accepts one line of 1–140 characters, so check the line
// before writing it: a bad line should fail loudly here, not at grading.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-140`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} characters to /output/entry.txt`);
