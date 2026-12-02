// Late Again: Funniest One-Line Excuse — make.fun entry for @iniwanz.
//
// One line, a straight-faced excuse for being late to work: the smart
// lock updated overnight, decided its owner was a burglar, and the
// morning went to sweet-talking the front door. Node 22, standard
// library only; the line is written verbatim to /output/entry.txt
// and gated before and after the write.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: opens as an apology for being late, then the lock's
// overnight update, the burglar mix-up, and the sweet-talked door.
const ENTRY =
  "Sorry I'm late, my smart lock updated overnight, decided I was a burglar, and I had to sweet-talk my own front door into letting me out.";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");
const MAX_CHARS = 159;

// The gate the bounty seals: one line, 1-159 characters, real text.
// Characters are counted as code points, the way the sealed scorer
// counts them.
function checkLine(line: string, where: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `${where}: line must be 1-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error(`${where}: line must contain more than whitespace`);
  }
  if (line.includes("\n")) {
    throw new Error(`${where}: line must be a single line`);
  }
  if (line !== line.trim()) {
    throw new Error(`${where}: line must not start or end with whitespace`);
  }
  if (/[^\x00-\x7F]/.test(line)) {
    throw new Error(
      `${where}: line must be plain ASCII, so bytes and characters agree`,
    );
  }
  const lower = line.toLowerCase();
  // It has to read as an excuse for being late, said to a boss.
  if (!lower.includes("late")) {
    throw new Error(`${where}: line must read as a late-to-work excuse`);
  }
  // The premise the rest of the field is unlikely to use: not the
  // alarm, not the traffic, not the dog.
  if (!lower.includes("smart lock")) {
    throw new Error(`${where}: line must keep its smart-lock premise`);
  }
  for (const stale of ["alarm", "traffic", "dog"]) {
    if (lower.includes(stale)) {
      throw new Error(`${where}: line must avoid the stock ${stale} excuse`);
    }
  }
  // The laugh: sweet-talking the front door into letting its owner out.
  if (!lower.includes("sweet-talk")) {
    throw new Error(`${where}: line must keep its sweet-talked door`);
  }
  if (!lower.includes("burglar")) {
    throw new Error(`${where}: line must keep the burglar mix-up`);
  }
  if (!line.endsWith(".")) {
    throw new Error(`${where}: line must end on its punchline, with a period`);
  }
}

checkLine(ENTRY, "entry");
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

// Gate the bytes that actually landed, so a short or altered write
// can never slip through unnoticed.
const onDisk = readFileSync(OUTPUT_PATH, "utf8");
checkLine(onDisk, "written entry");
if (onDisk !== ENTRY) {
  throw new Error("written entry does not match the excuse line");
}
// Plain ASCII means bytes and characters agree; if they ever drifted,
// the sealed scorer would count something different from what we gated.
if (Buffer.byteLength(onDisk, "utf8") !== [...onDisk].length) {
  throw new Error("written entry: byte length and character count disagree");
}

console.log(`wrote ${OUTPUT_PATH} (${[...ENTRY].length} characters)`);
