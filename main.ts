import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "WARNING: Human runs on snacks, spite, and 4% battery; if found complaining, apply food, lower expectations, and back away slowly.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
