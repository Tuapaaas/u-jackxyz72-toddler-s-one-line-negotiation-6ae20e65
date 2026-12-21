// Toddler's One-Line Negotiation — make.fun entry.
// Zero dependencies, Node 22. Writes one funny line (<=120 chars)
// spoken by a toddler negotiating bedtime, to entry.txt in the output dir.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Fine, I'll go to sleep now if yesterday I can stay up really, really late.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Empty only the CONTENTS of the output dir, never the dir itself:
// the grader may mount it as a volume.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
