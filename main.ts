// Midnight Pantry Rescue Recipe Cards — tier-check v3
// Tuna-pickle melt: pickle brine is the moisture, not extra mayo.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Filling budget: tuna, cheese and pickle hold a 3:1.3:1 ratio, and
// the wet ingredients stay small enough that the tortilla can crisp
// instead of steaming in its own filling.
const TUNA_G = 95;
const CHEESE_G = 40;
const PICKLE_G = 30;
if (Math.abs(TUNA_G / PICKLE_G - 3.17) > 0.2 || CHEESE_G / PICKLE_G < 1.2) {
  throw new Error("filling ratio drifted from tuna:cheese:pickle 3:1.3:1");
}

const LINES: string[] = [
  "Midnight Tuna-Pickle Melt — one pan, 9 min, serves 1",
  "60g tortilla, 95g drained tuna, 40g grated cheddar, 30g chopped pickles, 15g mayonnaise, 5g Dijon, 5ml pickle brine, 5ml oil, pepper. Ratio tuna:cheese:pickle 3:1.3:1 — cheese glues, pickle cuts fat.",
  "1) Mash tuna, mayo, Dijon, brine, pepper till just bound, not paste; fold in pickles. Liquid pooling? Drain 30 seconds: wet filling steams, never crisps.",
  "2) Oil a cold pan, tortilla flat, filling on one half to 1cm from edge, cheese over, fold, press with a mug 10 seconds.",
  "3) Medium-low 2.5 min till underside deep gold, leopard-spotted, crisp when tapped. Flip, press, 2 min more; lid last 30 seconds to steam-melt centre.",
  "4) Rest 60 seconds, halve: cheese pulls in strings, rim shatters.",
  "Rescue: soggy — dry pan 45 seconds a side. Leaking — leave 2cm border next time.",
  "Pro tip: brine, not extra mayo, is the moisture; acid makes canned tuna taste fresh at 1 a.m. Swap: mackerel, hard cheese.",
];

const entry = LINES.join("\n");
const chars = [...entry].length;
if (chars < 600 || chars > 1000 || !entry.trim()) {
  throw new Error(`entry is ${chars} chars, outside the 600-1000 gate`);
}
if (LINES.some((line) => line !== line.trim() || line.length === 0)) {
  throw new Error("every recipe line must be non-empty and trimmed");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
