import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Bitcoin closes 6 Dec 2026 at $55,200: the 3 Dec -13% slide left price
// oversold, so dip-buying and short-covering should lift it back toward
// the 50% retracement; a daily close below $50,700 would reopen the slide.
const text =
  "Bitcoin closes 6 Dec 2026 at $55,200. The 3 Dec -13% slide from $59,650 to $50,700 left it oversold, so dip-buying and short-covering should pull it back toward the 50% retracement. Wrong if a daily close falls below $50,700 — that reopens the slide.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n");
