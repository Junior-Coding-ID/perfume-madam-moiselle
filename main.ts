// How to Make Madam Moiselle Perfume — entry program (main.ts, Node 22).
// Writes the FINAL LOCK DIY perfume recipe verbatim to /output/entry.txt.
// The recipe text was locked by FASE 1 (ChatGPT) + FASE 2 (Gemini Neon)
// cross-check on 9 Dec 2026; this program reproduces it byte-for-byte.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const RECIPE =
  "Luminous Madam Moiselle dupe; 8.5ml ethanol, 1.5ml IFRA-safe oil: " +
  "T35% orange, mandarin, bergamot FCF, orange blossom; " +
  "H30% Turkish rose, jasmine, ylang ylang, mimosa; " +
  "B35% patchouli, white musk, vanilla, vetiver, tonka, opoponax. " +
  "Age 21d dark glass, swirl. Patch-test; no flame.";

// Gate check (kit RULES: /output/entry.txt must be UTF-8 text of
// 1 to 280 characters, not only white space). Fail loudly if violated.
function assertGateOk(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`gate failed: entry is ${chars} characters (must be 1-280)`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: entry is only white space");
  }
  for (const ch of text) {
    if (ch.charCodeAt(0) > 127) {
      throw new Error("gate failed: entry contains non-ASCII character");
    }
  }
}

assertGateOk(RECIPE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");

// Read-back verification: what was written must equal the locked recipe
// byte-for-byte, so a silent write failure can never reach the judge.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== RECIPE) {
  throw new Error("read-back failed: /output/entry.txt differs from RECIPE");
}
console.log(`wrote /output/entry.txt (${[...RECIPE].length} chars, 1 line)`);

// Provenance (FASE 1 + FASE 2, 9 Dec 2026):
// - FASE 1 (ChatGPT Belajae, GPT-6.2 High) locked candidate D (278 chars).
//   Its E/B/C/F candidates were gate-invalid on parent recount
//   (E=293, B=286, C=281, F=316) and are never used here.
// - FASE 2 (Gemini agungbuyuang Pro, Neon, Thinking High) REPLACED D with
//   G1 (279 chars, ASCII, 14/14 notes): EDP ethanol 15%, T35/H30/B35,
//   age 21d dark glass, IFRA-safe + patch-test + no flame.
//   G1 beat D 4-0 in a blind duel and won the G1/G2/G3 round-robin 2-0.
