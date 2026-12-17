// Midnight Pantry Rescue Recipe Cards — tier-check v2
// Smoky tomato couscous: season the steeping liquid, not the bowl.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Liquid budget: bean liquid plus boiling water must equal the steep
// volume the 1:1.5 couscous ratio is built on. Beans are microwaved
// first so they cannot cool the steep below hydration temperature.
const BEAN_LIQUID_ML = 40;
const BOILING_WATER_ML = 80;
const COUSCOUS_G = 80;
const STEEP_ML = BEAN_LIQUID_ML + BOILING_WATER_ML;
if (STEEP_ML !== 120) {
  throw new Error(`steep liquid is ${STEEP_ML}ml, expected 40+80=120ml`);
}
if (STEEP_ML / COUSCOUS_G !== 1.5) {
  throw new Error(`ratio ${COUSCOUS_G}g:${STEEP_ML}ml is not 1:1.5`);
}

const LINES: string[] = [
  "Smoky Tomato Couscous & Beans — one bowl, 8 min, serves 1",
  "80g couscous, 120g drained canned white beans, 40ml bean liquid + 80ml boiling water, 12g tomato paste, 10ml olive oil, 1 tsp smoked paprika, 1/4 tsp chilli flakes, 1 tsp vinegar, 2g salt.",
  "Ratio couscous:liquid = 1:1.5 (80g:120ml) — fluffy, never porridge.",
  "1. Microwave beans in a heatproof bowl 60 seconds, until steaming; add couscous. In a mug, whisk paste, oil, paprika, chilli, vinegar, salt, bean liquid; add boiling water, brick-red and glossy.",
  "2. Pour over, cover with a plate, steep 5 minutes. Do not stir.",
  "3. Fork-fluff 20 seconds from the base; rest 1 minute. Grains separate, beans creamy, each grain smoky-sweet, bright-edged.",
  "Rescue: dry +15ml boiling water, cover 1 minute; wet, fork uncovered 1 minute.",
  "Pro tip: season the steeping liquid, not the bowl — flavour enters each grain, no sauce pools below, no pot to wash.",
];

const entry = LINES.join("\n");
const chars = [...entry].length;
if (chars < 1 || chars > 1000 || !entry.trim()) {
  throw new Error(`entry is ${chars} chars, outside the 1-1000 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
