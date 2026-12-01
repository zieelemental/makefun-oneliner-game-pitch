// Ghostsave — Pitch a Game in One Line
// Writes a single 124-character pitch line to entry.txt.
// Deterministic: no dependencies, no network, no randomness, no time.
// Output dir: $MAKEFUN_OUTPUT_DIR if set, else /output (grader default).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Ghostsave: you're the ghost inside a corrupted save file, possessing NPCs to finish the game its player abandoned years ago.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
