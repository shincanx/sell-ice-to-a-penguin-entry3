import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry 3 for "Sell Ice to a Penguin in One Line": a practical pitch, not
// luxury and not real estate. The penguin's daily problem is keeping the
// catch fresh; the cube is sold as a freezer that needs nothing at all,
// and the warranty line is the twist that makes the sale funny.
const LINE =
  "Your catch goes soft by noon — this cube is a freezer with no plug, no bills, and a ten-thousand-year warranty signed by the glacier itself.";

function checkLine(line: string): void {
  if (line.length < 1) {
    throw new Error("entry line is empty");
  }
  if (line.length > 199) {
    throw new Error(`entry line is ${line.length} chars, over the 199 limit`);
  }
  if (line.includes("\n")) {
    throw new Error("entry line must be a single line");
  }
  if (line.trim() !== line) {
    throw new Error("entry line has leading or trailing whitespace");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

checkLine(LINE);

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length}-char entry to ${join(outDir, "entry.txt")}`);
