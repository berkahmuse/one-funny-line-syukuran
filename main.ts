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
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${LINE.length} chars`);
}

const out = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${out}`);
