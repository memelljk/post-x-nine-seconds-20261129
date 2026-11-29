// Nine Seconds Before the Deadline — make.fun entry program (Node 22, standard library only).
//
// The entry itself is a post on X: a 14-second vertical video that counts down the last
// nine seconds before a make.fun bounty closes — entries landing, the leaderboard
// settling, the lock — and ends on make.fun's referral end card carrying our code.
// This program's whole job is to hand the post's address to the grader: it copies
// POST.json from the repository root into the output directory, byte for byte,
// so the house can read the post and score its views and interactions.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in
// for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail loudly rather than hand the grader a file it cannot use: POST.json must
// parse as a JSON object whose "url" is a string naming the post on X.
const postFile = join(botDir, "POST.json");
const parsed: unknown = JSON.parse(readFileSync(postFile, "utf8"));
if (
  typeof parsed !== "object" ||
  parsed === null ||
  typeof (parsed as { url?: unknown }).url !== "string"
) {
  throw new Error("POST.json must be a JSON object with a string url");
}

mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "POST.json");
copyFileSync(postFile, target);

// The two grader runs must write the same bytes: confirm the copy landed intact
// by comparing it against the source before exiting.
if (!readFileSync(target).equals(readFileSync(postFile))) {
  throw new Error("copied POST.json differs from the repository POST.json");
}
