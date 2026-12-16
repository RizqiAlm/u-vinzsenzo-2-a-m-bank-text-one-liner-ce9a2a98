// It's Me, Your Account — a 2 A.M. bank-text one-liner for make.fun.
//
// The bounty: the funniest one-line text a bank account would send its
// owner at 2 A.M. after an impulse purchase, under 180 characters, in
// the account's own voice. The sealed gate checks that the program
// writes UTF-8 text of 1 to 179 characters to /output/entry.txt.
//
// The joke is the account's deadpan bookkeeping: it does not scold the
// purchase, it re-invoices it. A kayak bought at 2 A.M. is not a kayak;
// it is a nine-foot reminder that rent exists, delivered with a
// "Sleep well" that lands like a collections notice.
//
// Run with `node main.ts`. The output directory is /output, or
// $MAKEFUN_OUTPUT_DIR when that variable is set (local verification).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY_TITLE = "It's Me, Your Account";
const ENTRY_SLUG = 'u-vinzsenzo-2-a-m-bank-text-one-liner-ce9a2a98';
const MAX_CHARS = 179;

const LINE =
  "It's me, your account. You didn't buy a kayak at 2 a.m., " +
  'you bought a 9-foot reminder that rent exists. Sleep well.';

function assertWithinGate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `${ENTRY_TITLE} (${ENTRY_SLUG}): line is ${chars} characters, ` +
        `gate allows 1 to ${MAX_CHARS}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error(`${ENTRY_TITLE} (${ENTRY_SLUG}): line is only white space`);
  }
  if (line.includes('\n')) {
    throw new Error(`${ENTRY_TITLE} (${ENTRY_SLUG}): line must be one line`);
  }
  // A text message never arrives padded; reject stray edge white space
  // so the character count the gate sees is the joke and nothing else.
  if (line !== line.trim()) {
    throw new Error(
      `${ENTRY_TITLE} (${ENTRY_SLUG}): line has leading or trailing white space`,
    );
  }
}

function main(): void {
  assertWithinGate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
}

main();
