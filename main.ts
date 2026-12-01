// Tiny Robot Coffee Buddy Art Jam — entry program.
// The artwork (robot-coffee.png) is drawn in advance and shipped in this
// repo; this program simply copies it to the output directory verbatim,
// because the grader runs with no network and no image libraries.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "robot-coffee.png");
const target = join(outDir, "entry.png");

copyFileSync(source, target);

// Fail loudly instead of silently shipping an empty or missing image:
// the gate rejects anything that is not a whole PNG under 1 MiB.
const copied = statSync(target);
const original = statSync(source);
if (copied.size === 0 || copied.size !== original.size) {
  throw new Error(
    `entry.png is ${copied.size} bytes, expected ${original.size} — copy failed`,
  );
}
console.log(`wrote ${target} (${copied.size} bytes)`);
