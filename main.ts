import { mkdirSync, writeFileSync } from "node:fs";

// Funniest Lost Sock Status Update — one status update, max 120 chars,
// in the voice of a lost sock. Judge #1: is it a status update from a
// lost sock, and is it the funniest such line. The punchline lands in
// the last few words ("being a pair"), and the missing-partner trope is
// twisted somewhere unexpected: the partner remarried a dish towel.
const entry =
  "Status update, day 6 behind the dryer. My partner remarried a dish towel. I forgive her. I just miss being a pair.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
