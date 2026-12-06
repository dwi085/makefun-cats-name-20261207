import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: our cat's name and the real story behind it.
const ENTRY =
  "My cat is called Traffic because we found him parked in the middle of the road stopping cars, totally unbothered, and he still acts like he owns the place.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
