// Late Again: Funniest One-Line Excuse — make.fun entry for @iniwanz.
//
// One line, a straight-faced excuse for being late to work: the smart
// lock updated overnight, decided its owner was a burglar, and the
// morning went to sweet-talking the front door. Node 22, standard
// library only; the line is written verbatim to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: opens as an apology for being late, then the lock's
// overnight update, the burglar mix-up, and the sweet-talked door.
const ENTRY =
  "Sorry I'm late, my smart lock updated overnight, decided I was a burglar, and I had to sweet-talk my own front door into letting me out.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

console.log(`wrote ${OUTPUT_PATH} (${[...ENTRY].length} characters)`);
