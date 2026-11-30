// The Funniest Thing Your Washing Machine Would Say — make.fun entry.
// Writes one 95-char line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Gate (competition.yaml): UTF-8 text, 1-280 chars, not only whitespace.
// Deterministic: fixed text, no clock, no randomness, no network.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I ate your left sock. It was delicious. The right one is next, and there is nothing you can do.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");

// Read-back self-check: the file must hold exactly the line, inside the gate.
const back = readFileSync(target, "utf8");
if (back !== LINE) {
  console.error("self-check failed: entry.txt does not match the line");
  process.exit(1);
}
if (back.length < 1 || back.length > 280) {
  console.error("self-check failed: length " + back.length + " outside 1-280");
  process.exit(1);
}
if (back.trim().length === 0) {
  console.error("self-check failed: entry is whitespace only");
  process.exit(1);
}
// Extended self-check (revision): exact bytes, no trailing newline, pure ASCII.
const bytes = Buffer.from(back, "utf8");
if (bytes.length !== back.length) {
  console.error("self-check failed: non-ASCII bytes in entry");
  process.exit(1);
}
if (bytes.length !== 95) {
  console.error("self-check failed: expected 95 bytes, got " + bytes.length);
  process.exit(1);
}
if (back.endsWith("\n") || back !== back.trim()) {
  console.error("self-check failed: stray leading/trailing whitespace");
  process.exit(1);
}
for (let i = 0; i < back.length; i++) {
  const code = back.charCodeAt(i);
  if (code < 32 || code > 126) {
    console.error("self-check failed: non-printable char at " + i);
    process.exit(1);
  }
}
