// Fastest Digit Counter in Node 22
// Reads /input/<id>.in, counts ASCII digits 0-9 (bytes 48-57 only),
// writes exactly ten "digit count" lines to /output/<id>.out.
//
// Speed: one pass over the raw Buffer with a tight indexed loop.
// Subtracting 48 turns a digit byte into its index 0-9; the single
// range check skips every other byte. No regex, no string work, no
// per-character method calls, no lookup table to build.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const buf = readFileSync("/input/" + name);

const counts = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
for (let i = 0, n = buf.length; i < n; i++) {
  const b = buf[i] - 48;
  if (b >= 0 && b <= 9) counts[b]++;
}

let out = "";
for (let d = 0; d < 10; d++) out += d + " " + counts[d] + "\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), out);
