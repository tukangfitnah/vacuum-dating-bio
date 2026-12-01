// Funniest Robot Vacuum Dating Bio: the vacuum's own dating-app bio.
//
// The entry is a single line, picked here and written out by this
// program. It speaks as the machine: an ex, a habit of circling the
// room, and a closing turn that makes the ex a piece of furniture —
// the very thing a robot vacuum spends its life bumping into.
//
// The program reads no input and makes no choice while it runs. It
// writes the line, and nothing else, to /output/entry.txt.
//
// Output contract: entry.txt holds the line exactly (70 characters, no
// trailing newline), byte-identical on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "My ex said I go in circles. She wasn't wrong \u2014 she was just furniture.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
