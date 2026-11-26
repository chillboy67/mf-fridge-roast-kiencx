// Entry: one line roasting the smart fridge (max 160 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My smart fridge texts me 'out of kale' while I eat ice cream at 2 a.m. — it has Wi-Fi, a touchscreen, and zero respect.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
