// The Resolution I Already Broke: One Funny Line
// Writes the single entry line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I resolved to hit the gym daily; by January 2nd my only reps were lifting the fridge door to check for cake.";

// Gate: UTF-8 text of 1 to 160 characters, not only white space.
if (entry.trim().length === 0 || [...entry].length > 160) {
  throw new Error("entry outside the 1-160 character gate");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
