// The Product Photo Prompt Formula
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 780;
const REQUIRED_SECTIONS = ["FORMULA:", "EXAMPLE:", "SWAP ONLY:"];
const formula = [
  "FORMULA: 'Studio product photo of [PRODUCT], [ANGLE: 3/4 hero view], on [BACKGROUND: seamless matte pastel], [LIGHTING: large softbox left + rim light right, soft shadow], [LENS: 85mm, f/8, tack-sharp label], [STYLE: clean e-commerce, true color, no props, no hands, no text], ultra-detailed, 4k.'",
  "EXAMPLE: 'Studio product photo of a small amber glass candle jar, 3/4 hero view, on seamless matte cream, large softbox left + rim light right, soft shadow, 85mm f/8, tack-sharp label, clean e-commerce, true color, no props, no hands, no text, ultra-detailed, 4k.'",
  "SWAP ONLY: product, angle, background color, mood word. Never swap lighting/lens/style — that is the brand look.",
].join("\n");

if ([...formula].length > LIMIT) throw new Error(`formula is ${[...formula].length} chars (limit ${LIMIT})`);
for (const section of REQUIRED_SECTIONS) {
  if (!formula.includes(section)) throw new Error(`missing section ${section}`);
}
for (const slot of ["[PRODUCT]", "[ANGLE", "[BACKGROUND", "[LIGHTING", "[LENS", "[STYLE"]) {
  if (!formula.includes(slot)) throw new Error(`missing slot ${slot}`);
}

const dir = process.env.OUTPUT_DIR ?? "/output";
try {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), formula + "\n", "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync(join("output", "entry.txt"), formula + "\n", "utf8");
}
console.log(formula);
