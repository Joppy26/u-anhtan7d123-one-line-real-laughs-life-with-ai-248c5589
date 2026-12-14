import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke lands on the lopsided trade: the setup promises saved time, then the numbers quietly reveal the prompt cost more than the task ever would have.
const entry =
  "I now spend ten minutes crafting the perfect prompt for my AI assistant to save me two minutes of work.";

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
