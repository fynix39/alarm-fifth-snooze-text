// After the fifth snooze the clock stops ringing and starts reporting:
// last night's optimistic "new me" has handed the excuse to the blanket.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "That's five. Last night's 'new me, up at six' just asked the blanket to tell your 9 a.m. they're not coming.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, line + "\n", "utf8");
chmodSync(entryPath, 0o644);
