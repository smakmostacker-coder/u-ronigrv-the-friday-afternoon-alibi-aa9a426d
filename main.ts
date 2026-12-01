// The Friday Afternoon Alibi — make.fun one-liner entry.
//
// A tiny program with one job: take the alibi line, make sure it is a
// well-formed single-line entry, and drop it into the output file the
// grader reads. Everything here uses only the Node standard library.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The alibi itself. This exact wording is the whole entry, so it lives
// in exactly one place and every check below runs against this value.
// (Kept verbatim on purpose: the competition grades this line as-is.)
const ALIBI =
  "The production database is down, the rollback was in the backup I deleted, and the on-call team left at noon — so this is now officially Monday's problem.";

// Longest an entry is allowed to be, measured in code points.
const MAX_ENTRY_LENGTH = 160;

// Where the finished entry goes. The harness sets MAKEFUN_OUTPUT_DIR;
// fall back to /output/entry.txt when it does not.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// A line is only usable when it has real content, fits the length cap,
// and stays on a single line — no embedded newlines or carriage returns.
function entryIsUsable(text: string): boolean {
  if (text.trim().length === 0) return false;
  if ([...text].length > MAX_ENTRY_LENGTH) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  return true;
}

// Bail out loudly instead of writing a bad entry.
function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  if (!entryIsUsable(ALIBI)) {
    fail("entry failed validation before writing");
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, `${ALIBI}\n`, "utf8");

  // Read the file back and confirm what landed on disk is exactly the
  // line we meant to write — trailing newline aside.
  const written = readFileSync(OUTPUT_FILE, "utf8");
  const roundTripped = written.replace(/\n$/, "");
  if (roundTripped !== ALIBI || !entryIsUsable(roundTripped)) {
    fail("written entry does not match the validated entry");
  }

  console.log(`entry written to ${OUTPUT_FILE}`);
}

main();
