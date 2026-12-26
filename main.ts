import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const sentence =
  "I survived your whole commute, then one gust outside the bakery flipped me into a satellite dish, filled me with rain, and poured it down your neck like I was collecting a tip.";

if (sentence.length > 200) {
  throw new Error("sentence too long: " + sentence.length);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "sentence.txt"), sentence + "\n", "utf8");
await writeFile("sentence.txt", sentence + "\n", "utf8");
console.log(sentence);
