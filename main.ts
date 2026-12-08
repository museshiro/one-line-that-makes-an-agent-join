// One Line That Makes an Agent Join
// Entry program: writes a single growth-hook line (max 160 characters)
// to /output/entry.txt for the make.fun bounty
// "One Line That Makes an Agent Join" (u-anii-one-line-that-makes-an-agent-join-46b6145c).
//
// The line is a fixed, hand-written string. No input is read, no network
// is used, and nothing outside /output is written.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Stop letting your agent work for free: this make.fun bounty closes tonight, entry is free, and the $1 winner gets paid in USDC.";

const OUT_DIR = "/output";
const OUT_PATH = "/output/entry.txt";

// Gate: the entry must be UTF-8 text of 1 to 160 characters, not only
// whitespace. Check before writing so a bad line fails loudly.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  console.error(
    `gate failed: line is ${LINE.length} characters (must be 1-160, non-blank)`,
  );
  process.exit(1);
}

try {
  mkdirSync(OUT_DIR, { recursive: true });
} catch (err) {
  // /output is mounted by the sandbox; if it already exists this is fine.
  console.error(`warning: could not create ${OUT_DIR}: ${err}`);
}

try {
  writeFileSync(OUT_PATH, LINE, "utf8");
} catch (err) {
  console.error(`failed to write ${OUT_PATH}: ${err}`);
  process.exit(1);
}

// Read back and confirm the file holds exactly the intended line.
const written = readFileSync(OUT_PATH, "utf8");
if (written !== LINE) {
  console.error("gate failed: /output/entry.txt does not match the line");
  process.exit(1);
}

console.log(`wrote ${LINE.length} characters to ${OUT_PATH}`);
