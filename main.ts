// Prediction: Solana's Lowest Price in the Next 24 Hours — the make.fun entry point (Node 22, stdlib only).
//
// The whole entry is a single original line, written by a program. This
// program writes it, byte for byte, to entry.txt in the output directory:
// the grader runs it with /output, locally MAKEFUN_OUTPUT_DIR points
// wherever you like.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no randomness: the same line comes out every run.
//
// The call, made 8 Dec 2026 ~17:30 UTC with SOL trading at $59.30, down
// 1.6% over 24h, inside a 48h range of $58.76-$62.80: the slide from the
// $62.80 high is still running, the $58.76 two-day low is the next level
// to give way, and resting bids cluster at $56 — so the 24h low prints
// just above that bid wall, at $56.40. One exact number, no range, no
// hedge: a level a trader can actually act on. Bold because it calls for
// the recent low to break, not hold: a ~5% further slide from here.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const PREDICTION =
  'Lowest SOL in the next 24h: $56.40 — the $58.76 two-day low breaks as the slide from $62.80 runs on and bids wait at $56.';

// The gate is the brief itself: one line, 1 to 180 characters, UTF-8,
// not only white space, carrying one exact price and a reason. Fail
// loudly here rather than shipping a bad entry.txt.
if (
  !PREDICTION ||
  [...PREDICTION].length < 1 ||
  [...PREDICTION].length > 180 ||
  PREDICTION.trim().length === 0 ||
  PREDICTION.includes('\n') ||
  !/\$\d+\.\d{2}/.test(PREDICTION)
) {
  throw new Error(`entry prediction violates the brief (${[...PREDICTION].length} chars)`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), PREDICTION, 'utf8');

console.log(`wrote entry.txt (${PREDICTION.length} characters)`);
