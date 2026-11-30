// One Funny Line — @syukuran entry
// Deterministic program (Node 22+): writes one fixed funny line to
// /output/entry.txt (or to the path given as argv[2] for a local check).
// No input, no randomness, no network, no clock — every run produces
// byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "My mirror fogged up this morning, so I wrote 'help' in the steam. My reflection wrote back: 'same.'";

// Gate self-check (mirrors the competition gate): 1–200 chars, not only
// whitespace. Fail loudly instead of writing an invalid entry.
// Extracted into a helper so each rule is named and testable on its own.
function validateLine(line: string): void {
  const problems: string[] = [];
  if (line.length < 1) problems.push("empty line");
  if (line.length > 200) problems.push(`too long: ${line.length} chars`);
  if (line.trim().length === 0) problems.push("whitespace only");
  if (problems.length > 0) {
    throw new Error(`entry line fails the gate: ${problems.join("; ")}`);
  }
}

validateLine(LINE);

const out = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
// Write the line exactly as-is: no trailing newline, no encoding
// conversion, so the bytes on disk are the entry itself and every run
// is byte-identical.
writeFileSync(out, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${out}`);
