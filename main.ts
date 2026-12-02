import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I told my computer I needed space, so it deleted my files and gave me 500GB of emotional distance.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n");
