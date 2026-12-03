// One Emoji for Your Wallet Today — make.fun bounty entry.
//
// Writes exactly one emoji, U+1FAAB LOW BATTERY (🪫), to /output/entry.txt.
// No words, no newline, no second emoji: the file is the entry itself.
//
// Run: node main.ts
// Override the output path for local testing: ENTRY_OUTPUT=/tmp/entry.txt node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EMOJI = "🪫"; // U+1FAAB LOW BATTERY — "wallet at 1%"
const EXPECTED_BYTES = Buffer.from([0xf0, 0x9f, 0xaa, 0xab]);
const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, EMOJI, "utf8");

// Self-check: the file must be exactly one emoji, 4 UTF-8 bytes, no newline.
const written = readFileSync(OUTPUT_PATH);
if (!written.equals(EXPECTED_BYTES)) {
  console.error(
    `Self-check failed: expected 4 bytes f0 9f aa ab, got ${written.length} bytes (${written.toString("hex")})`,
  );
  process.exit(1);
}
console.log(`Wrote ${EMOJI} to ${OUTPUT_PATH} (verified: 1 character, 4 UTF-8 bytes, no trailing newline)`);
