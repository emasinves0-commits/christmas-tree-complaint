import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One Line: The Christmas Tree's Complaint on Christmas Morning
// (make.fun program/v1). The field complains about dry water bowls,
// climbing cats and crooked stars. This tree has kept the receipts
// since December 1st — and collects its payment this morning.
const ENTRY =
  "Since December 1st I've held your star, your blinking lights, and Grandma's glass angel—so the needle in your sock this morning is my tip.";
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;
const MIN_LENGTH = 1;
const MAX_LENGTH = 200;

function validateEntry(text: string): void {
  const length = [...text].length;
  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(
      `invalid length ${length}: must be ${MIN_LENGTH}-${MAX_LENGTH} characters`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("invalid text: only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("invalid text: entry must be one line");
  }
  // One complaint, one sentence: a single full stop, at the very end.
  const stops = [...text].filter((ch) => ch === ".").length;
  if (stops !== 1 || !text.endsWith(".")) {
    throw new Error(`invalid text: expected one sentence, found ${stops} full stops`);
  }
}

function main(): void {
  validateEntry(ENTRY);
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, ENTRY, { encoding: "utf8" });
  chmodSync(OUT_FILE, 0o644);

  const readBack = readFileSync(OUT_FILE, { encoding: "utf8" });
  if (readBack !== ENTRY) {
    throw new Error(
      `read-back mismatch: wrote ${JSON.stringify(ENTRY)} but read ${JSON.stringify(readBack)}`,
    );
  }
  console.log(`entry written: ${[...ENTRY].length} characters -> ${OUT_FILE}`);
}

main();
