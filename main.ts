import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One Line: The Christmas Tree's Complaint on Christmas Morning
// (make.fun program/v1). The field complains about dry water bowls,
// climbing cats and crooked stars. This tree kept the ledger instead:
// three weeks of unpaid labour, one fragile heirloom angel balanced on
// its weakest branch, and payment collected this morning — a single
// needle in a sock, reclassified in the last two words from accident
// to wages.
const ENTRY =
  "Since December 1st I've held your star, your blinking lights, and Grandma's glass angel on my weakest branch, unpaid—so no, the needle in your sock isn't an accident, it's my tip.";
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
  // The sealed gate, in words: the tree itself, holding all three —
  // ornaments (the glass angel), lights, and a star — and complaining.
  for (const required of ["star", "lights", "angel"]) {
    if (!text.toLowerCase().includes(required)) {
      throw new Error(`invalid text: complaint must mention the ${required}`);
    }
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
  const bytes = new TextEncoder().encode(ENTRY).length;
  console.log(
    `entry written: ${[...ENTRY].length} characters, ${bytes} bytes -> ${OUT_FILE}`,
  );
}

main();
