// Quantum One-Liner Sprint — entry program.
// Writes one quantum-flavoured line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22+ standard library only. Run: node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Angle: commitment reframed as superposition — every self agreed, but
// measurement picks the one who has to actually show up.
const LINE =
  "I don't have commitment issues — I have superposition: every version of me said yes, but only the measured one has to show up.";

if (LINE.includes("\n")) throw new Error("entry must be a single line");
if (LINE.length < 1 || LINE.length > 280)
  throw new Error(`entry must be 1-280 chars, got ${LINE.length}`);
if (LINE.trim() !== LINE) throw new Error("entry must not have leading or trailing spaces");
if (!LINE.endsWith(".")) throw new Error("entry must end with a full stop");

writeFileSync(join(outDir, "entry.txt"), LINE + "\n");
console.log(`wrote entry.txt (${LINE.length} chars)`);
