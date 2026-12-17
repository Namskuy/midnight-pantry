// Midnight Pantry Rescue Recipe Cards
// Pasta e ceci, one pot, exact ratios, mashed-third cream.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Midnight Pasta e Ceci — one pot, 13–14 min, serves 1
80g orzo or small shells, 120g canned chickpeas (drained; keep liquid), 240ml total liquid (chickpea liquid + water to top up), 15ml olive oil (10+5ml), 1 sliced garlic clove, 10g tomato paste, 1/2 tsp chilli flakes, 1/2 tsp dried rosemary, crushed, 3g salt, 10g grated hard cheese if you have it.
Ratio pasta:chickpeas:liquid = 1:1.5:3 — risotto, not soup.
1. 10ml oil, rosemary, chilli, medium heat, 30 seconds, until fragrant.
2. Garlic, tomato paste; fry 90 seconds until brick-red, sweet-smelling.
3. Chickpeas, liquid, salt, small pot; boil, add pasta, low simmer uncovered 8–9 min, stir each minute.
4. Mash about a third (~40g) of chickpeas on the pot wall; stir 30 seconds, glossy and spoon-coating.
5. Rest off heat 1 minute. Cheese if using, remaining 5ml oil on top.
Pro tip: that mashed third is your cream — no cream, no pasta-draining; starch keeps it silky to the last bite.`;

const chars = [...ENTRY].length;
if (chars < 1 || chars > 1000 || !ENTRY.trim()) {
  throw new Error(`entry is ${chars} chars, outside the 1-1000 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
