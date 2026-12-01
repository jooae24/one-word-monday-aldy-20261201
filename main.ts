// One Word Monday (u-aldy998-one-word-monday-5ee29a92).
// Writes the chosen single word summing up Monday to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default ./out/entry.txt).
// Gate: UTF-8 text of 1 to 16 characters, one word or one emoji.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Mondaze";
const MIN_CHARS = 1;
const MAX_CHARS = 16;

const chars = [...ENTRY];
if (chars.length < MIN_CHARS || chars.length > MAX_CHARS) {
  throw new Error(`entry is ${chars.length} chars, outside ${MIN_CHARS}-${MAX_CHARS}`);
}
if (ENTRY.trim() !== ENTRY || ENTRY.length === 0) {
  throw new Error("entry must not be empty or padded with whitespace");
}
if (/\s/.test(ENTRY)) {
  throw new Error("entry must be a single word with no spaces");
}
if (!/^[A-Za-z]+$/.test(ENTRY)) {
  throw new Error("entry must be letters only so it reads as one clean word");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("round-trip mismatch: written file differs from entry");
}
console.log(`OK: wrote ${chars.length} chars to ${join(outDir, "entry.txt")}`);
console.log(`OK: verified round-trip, ${[...written].length} chars`);
