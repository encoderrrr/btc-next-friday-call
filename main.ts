import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: a single exact Bitcoin USD number for next Friday
// (18 December 2026) and the single sharpest reason behind it.
// Context at writing (15 Dec 2026): BTC near $44.5-45.2k after a
// sharp weekly drop, so the call is a positioning squeeze, not momentum.
const CALL = "Bitcoin closes Friday 18 Dec 2026 at $46,850";
const REASON =
  "crowded shorts cover into monthly options expiry as ETF outflows stall, squeezing price toward last week's range";
const TEXT = `${CALL}: ${REASON}.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const length = [...TEXT].length;
if (length < 1 || length > 160 || TEXT.trim().length === 0) {
  throw new Error(`entry text must be 1-160 characters, got ${length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
