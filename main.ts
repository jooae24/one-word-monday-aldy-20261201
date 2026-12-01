// one-word-monday-aldy-20261201
//
// make.fun bounty: "One Word Monday".
// One word that sums up a Monday: the weekend is over, the
// week has begun, and the feeling is instantly recognisable.
// One entry, 16 characters max. This program checks the word and
// writes it to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const ENTRY =
  "Mondoom";

const MIN_CHARS = 1;
const MAX_CHARS = 16;

function checkEntry(text: string): void {
  if (!text) throw new Error("entry is empty");
  if (text.length < MIN_CHARS) throw new Error("entry is too short");
  if (text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars; the limit is ${MAX_CHARS}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.trim() !== text) throw new Error("entry has leading/trailing whitespace");
  if (/\s\s/.test(text)) throw new Error("entry has a double space");
  if (/\s/.test(text)) throw new Error("entry must be a single word");
}

function main(): void {
  checkEntry(ENTRY);
  const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  mkdirSync(outputDir, { recursive: true });
  const outputFile = join(outputDir, "entry.txt");
  writeFileSync(outputFile, ENTRY + "\n", "utf8");
  console.log(`entry (${ENTRY.length} chars) saved to ${outputFile}`);
}

main();
