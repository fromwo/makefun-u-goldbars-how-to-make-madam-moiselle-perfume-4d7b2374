// How to Make Madam Moiselle Perfume
// An original "inspired by" DIY recreation from the public scent notes —
// the commercial formula is proprietary.
// Node 22 standard library only. No network, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One compact recipe: proportions, maceration steps and safety notes,
// with every public note of the Madam Moiselle scent profile.
const RECIPE =
  "Madam Moiselle, inspired: 12% top orange, mandarin, bergamot, orange blossom; 18% heart Turkish rose, jasmine, ylang ylang, mimosa; 10% base patchouli, white musk, vanilla, vetiver, tonka, opoponax in alcohol. Macerate 2 wks, shake daily. Patch-test; skip broken skin; keep dark.";

const charCount = [...RECIPE].length;
if (charCount < 1 || charCount > 280) {
  throw new Error(`RECIPE must be 1-280 characters, got ${charCount}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
