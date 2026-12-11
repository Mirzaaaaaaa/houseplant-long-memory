import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PLANT_NOTE =
  "I love watching you carry a fresh iced coffee past my shelf every morning; my crispy lower leaves find your hydration inspiring.";

if (PLANT_NOTE.trim().length === 0 || PLANT_NOTE.length > 200) {
  throw new Error(`Plant note length out of range: ${PLANT_NOTE.length}`);
}

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, PLANT_NOTE, "utf8");
process.stdout.write(`${PLANT_NOTE}\n`);
