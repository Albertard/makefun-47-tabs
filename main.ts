import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I opened 47 tabs to fix one typo because tab 3 insisted the typo was a feature, tab 19 filed a complaint, and by tab 47 I was mediating a custody dispute between two spellcheckers.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;

function gate(entry: string): void {
  const chars = [...entry];
  if (chars.length < MIN_CHARS || chars.length > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS} to ${MAX_CHARS} characters, got ${chars.length}`);
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

gate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
