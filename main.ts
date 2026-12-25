import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "it's 3pm and i'm just a ceramic echo. refill me or i'm telling the espresso machine you called it 'basically a kettle.'";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n");
