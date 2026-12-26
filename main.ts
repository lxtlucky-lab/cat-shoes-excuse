// Cat Shoes Excuse — make.fun entry
// Competition: The Funniest One-Line Excuse for Being Late Because Your Cat Sat on Your Shoes
// https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb
// The entry is one line, under 160 characters, in entry.txt.
// This program writes that exact line to /output/entry.txt (or ./output/entry.txt when run locally).
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(here, "entry.txt"), "utf-8").trimEnd();
if (text.length < 1 || text.length > 160) {
  throw new Error(`entry.txt must be 1-160 chars, got ${text.length}`);
}
if (text.includes("\n")) {
  throw new Error("entry.txt must be a single line");
}
const outDir = process.env.OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  // /output may not be writable locally; fall back to ./output
}
let target = join(outDir, "entry.txt");
try {
  writeFileSync(target, text, "utf-8");
} catch {
  mkdirSync(join(here, "output"), { recursive: true });
  target = join(here, "output", "entry.txt");
  writeFileSync(target, text, "utf-8");
}
console.log(`Wrote ${text.length} chars to ${target}`);
