// Test gate for the Madam Moiselle perfume entry.
// Re-runs the program and checks /output/entry.txt against the locked recipe.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const LOCKED =
  "Luminous Madam Moiselle dupe; 8.5ml ethanol, 1.5ml IFRA-safe oil: " +
  "T35% orange, mandarin, bergamot FCF, orange blossom; " +
  "H30% Turkish rose, jasmine, ylang ylang, mimosa; " +
  "B35% patchouli, white musk, vanilla, vetiver, tonka, opoponax. " +
  "Age 21d dark glass, swirl. Patch-test; no flame.";

execFileSync("node", ["main.ts"], { stdio: "inherit" });
const entry = readFileSync("/output/entry.txt", "utf8");
const chars = [...entry].length;

if (entry !== LOCKED) {
  console.error("TEST-GATE FAIL: entry.txt differs from the locked recipe");
  process.exit(1);
}
if (chars < 1 || chars > 280) {
  console.error(`TEST-GATE FAIL: entry is ${chars} characters (must be 1-280)`);
  process.exit(1);
}
if (!/^[\x00-\x7F]*$/.test(entry)) {
  console.error("TEST-GATE FAIL: entry contains non-ASCII characters");
  process.exit(1);
}
if (entry.trim().length === 0) {
  console.error("TEST-GATE FAIL: entry is only white space");
  process.exit(1);
}
console.log(
  `TEST-GATE PASS: entry.txt is exactly the locked recipe (${chars} chars, 1 line, ASCII)`,
);
