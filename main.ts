// perfume-one-line-v2 — main.ts (chunk 1)
// DIY Madam Moiselle perfume recipe entry for make.fun.
// The program writes one recipe line to /output/entry.txt
// (outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The recipe: a 278-character "inspired by" recreation of Madam Moiselle
// from its public notes. Top: orange, mandarin, bergamot FCF, orange
// blossom. Heart: Turkish rose, jasmine, ylang ylang, mimosa. Base:
// patchouli, white musk, vanilla, vetiver, tonka, opoponax.
const ENTRY =
  "Sunlit Madam Moiselle muse; 30ml jojoba, 3ml oils: " +
  "Top 4pt: orange, mandarin, bergamot FCF, orange blossom; " +
  "Heart 3pt: Turkish rose, jasmine, ylang ylang, mimosa; " +
  "Base 3pt: patchouli, white musk, vanilla, vetiver, tonka, opoponax. " +
  "Age 14d dark glass, swirl. Patch-test; no eyes.";

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 280
// characters, not only white space.
const MIN_CHARS = 1;
const MAX_CHARS = 280;

// Gate check, run before anything is written: length in characters,
// one line, no leading or trailing space, not only white space.
function gateCheck(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `GATE FAIL: ${text.length} chars, need ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("GATE FAIL: entry is only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("GATE FAIL: entry must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("GATE FAIL: leading or trailing space");
  }
}

// Output directory: the grader reads /output/entry.txt. Outside the
// grader, MAKEFUN_OUTPUT_DIR stands in for /output, so a local run
// points it at an empty directory instead.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

gateCheck(ENTRY);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
process.stdout.write(ENTRY + "\n");

