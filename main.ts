// Peanut Butter Nose — Cutest Dog Picture Showdown
// Entry program: writes the AI-generated picture to $OUTPUT_DIR/entry.png,
// byte-identical to the bundled asset. Node 22 stdlib only, no network,
// no randomness, no environment secrets.
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "assets", "dog.jpg");
const outputDir = process.env.OUTPUT_DIR || "/output";
const target = join(outputDir, "entry.png");

const expectedBytes = 193008;
const expectedSha256 = "3b0f6d1ac9d8eef52c4e319f1119ca2a9114cf9927af9e461d41af6f50c6fc8f";

if (!existsSync(source)) {
  console.error(`missing asset: ${source}`);
  process.exit(1);
}

const sourceStat = statSync(source);
if (sourceStat.size !== expectedBytes) {
  console.error(
    `integrity check failed: assets/dog.jpg is ${sourceStat.size} bytes, expected ${expectedBytes}`,
  );
  process.exit(1);
}

const sourceHash = createHash("sha256").update(readFileSync(source)).digest("hex");
if (sourceHash !== expectedSha256) {
  console.error(`integrity check failed: assets/dog.jpg sha256 ${sourceHash} does not match expected ${expectedSha256}`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, target);

const outStat = statSync(target);
const outHash = createHash("sha256").update(readFileSync(target)).digest("hex");
console.log(`wrote ${target}: ${outStat.size} bytes, sha256 ${outHash}`);
if (outStat.size !== expectedBytes || outHash !== expectedSha256) {
  console.error("integrity check failed: output does not match the bundled asset byte for byte");
  process.exit(1);
}
console.log("entry.png is byte-identical to assets/dog.jpg");
