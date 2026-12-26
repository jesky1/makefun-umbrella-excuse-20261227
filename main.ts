import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const excuse =
  "I survived your whole commute, then one gust outside the bakery flipped me into a satellite dish, filled me with rain, and poured it down your neck like I was collecting a tip.";

if (excuse.length > 200) {
  throw new Error("excuse too long: " + excuse.length);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
await writeFile("entry.txt", excuse + "\n", "utf8");
console.log(excuse);
