// The Cold-Email Subject Line Formula — one reusable fill-in formula
// plus one filled example, under 40 words in total.
// Writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Formula: [Name], [Company]'s [visible friction], costing [loss] — worth [time] minutes?
Example: Maya, Northwind's checkout asks for email twice, costing guest sales — worth 12 minutes?`;

function selfCheck(text: string): void {
  const chars = [...text].length;
  // +1 for the trailing newline written to entry.txt, still inside the gate.
  if (chars < 1 || chars + 1 > 280) throw new Error(`gate: ${chars} chars, need 1-279`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  const words = text.split(/\s+/).filter(Boolean).length;
  if (words >= 40) throw new Error(`words: ${words}, need fewer than 40`);
  const lines = text.split("\n");
  if (lines.length !== 2) throw new Error(`lines: ${lines.length}, need formula + example`);
  if (!lines[0].startsWith("Formula: ")) throw new Error("missing formula line");
  if (!lines[1].startsWith("Example: ")) throw new Error("missing example line");
  // Every fill-in slot must be obvious and present in the formula.
  for (const slot of ["[Name]", "[Company]", "[visible friction]", "[loss]", "[time]"]) {
    if (!lines[0].includes(slot)) throw new Error(`missing slot: ${slot}`);
  }
  // The filled example must follow the formula exactly: name, company,
  // one concrete visible friction, the loss it causes, and a small time ask.
  for (const filled of [
    "Maya, Northwind's checkout asks for email twice, costing guest sales",
    "worth 12 minutes?",
  ]) {
    if (!lines[1].includes(filled)) throw new Error(`example does not follow formula: ${filled}`);
  }
  // No spam gimmicks a busy stranger would delete on sight.
  if (/!|\$\$|FREE|guaranteed|act now/i.test(text)) throw new Error("spam gimmick present");
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
