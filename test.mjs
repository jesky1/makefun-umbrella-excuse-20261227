import { readFile } from "node:fs/promises";

const text = (await readFile("sentence.txt", "utf8")).trim();
if (!text || text.length > 200) throw new Error("bad length: " + text.length);
if (text.includes("\n")) throw new Error("must be one line");
if (!text.endsWith(".")) throw new Error("must end with a period");
console.log("ok", text.length, "chars");
