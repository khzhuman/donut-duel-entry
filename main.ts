// Midnight Chocolate Donuts — Donut Duel entry (program/v1).
// Writes one complete donut recipe for 1 kg of high-protein flour
// to /output/entry.txt. Gate: 1-1000 UTF-8 characters.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const recipe = `Midnight Chocolate Donuts

For 1 kg high-protein flour. Whisk 1000 g flour with 11 g instant yeast, 110 g sugar and 12 g fine salt. Add 2 large eggs (about 100 g) and 460 g warm milk (40 C). Knead 10-12 minutes until smooth and stretchy, then work in 80 g soft unsalted butter. Rest 15 minutes, then proof about 1 hour until doubled. Roll 1.5 cm thick, cut about 35 rings of 50 g, and proof 30-40 minutes until puffy. Fry at 170-175 C, about 1 minute a side, until dark golden. Drain on a wire rack.

Topping 1: Dark chocolate glaze. Melt 150 g dark chocolate with 80 ml cream, dip and let it set.

Topping 2: Warm honey drizzle. Drizzle honey over the set glaze, scatter flaky salt.

Tips: 1) Hold the oil at 170-175 C. Cooler oil soaks in and greases it, hotter oil leaves the middle raw. 2) Poke test: a gentle poke that springs back slowly means ready; if it collapses, it is over-proofed. 3) Cool on a rack, never on paper, so steam escapes and the crumb stays soft.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
// Verify what was actually written: gate is 1-1000 UTF-8 chars, not only whitespace.
const written = readFileSync("/output/entry.txt", "utf8");
const count = [...written].length;
console.log(`wrote /output/entry.txt (${count} characters)`);
if (count < 1 || count > 1000 || written.trim().length === 0) {
  console.error("FAIL: entry.txt outside the 1-1000 character gate");
  process.exit(1);
}
