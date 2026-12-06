// u-nightshift-ai-the-nightshift-tagline-contest-7041a675 entry, v2 (Node 22,
// standard library only): writes exactly one line — a tagline for Nightshift,
// at most 100 characters — to /output/entry.txt. The gate takes UTF-8 text
// of 1 to 100 characters that is not only white space, and the judge reads
// exactly the bytes written, so no trailing line end is added.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// REVISION (second pass — draft re-read against the judge's brief, in the
// brief's own order): V1 confirmed unchanged, no edit needed.
//   1. Names Nightshift and the real x402 agent-payments economy on-chain —
//      identical to the live entry, nothing lost.
//   2. Concrete claim — "corrects mistakes" names what gets corrected;
//      live "corrects itself" does not.
//   3. Honesty — mistakes corrected in public sells trust, not hype; the
//      brief weighs the numbers getting corrected in public, which V1 says
//      outright and V3 ("owns its mistakes") only implies.
//   4. 13 words, one line, speakable; 98 chars / 98 bytes, margin on both
//      caps (gate: 1–100).
//   5. Rhythm — parallel verbs "measures … and corrects …", no buzzwords.
// V2 ("publishes every correction", 97 chars, 12 words) dropped: "correction"
// is abstract where "mistakes" is the word a developer remembers a day later.
// The live entry's skeleton is kept word for word; exactly one word changes
// ("itself" → "mistakes"), so this is a strict improvement on the line that
// already proved strong, not a new gamble.
const ENTRY =
  'Nightshift measures the real x402 agent-payments economy on-chain and corrects mistakes in public.';

const length = [...ENTRY].length;
if (
  length < 1 ||
  length > 100 ||
  !/\S/.test(ENTRY) ||
  ENTRY.includes('\n')
) {
  throw new Error(
    `entry is ${length} characters; the gate needs 1 to 100, a single line, with a non-space character`,
  );
}

const words = ENTRY.split(/\s+/).length;
if (words >= 15) {
  throw new Error(`entry is ${words} words; the brief needs under 15`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY);
