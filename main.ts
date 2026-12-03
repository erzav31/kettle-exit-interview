import { mkdirSync, writeFileSync } from "node:fs";

// The Kettle's 18-Minute Exit Interview: one line, 120 characters max.
// A kettle whistles its resignation letter; HR keeps its owner behind
// for the kettle's exit interview. First person, one numbered detail,
// twist at the end.
const LINE =
  "My kettle whistled a resignation letter, and HR kept me for its 18-minute exit interview.";

// Gate: entry must be 1-120 characters (UTF-8 code points).
// Fail loud: abort with a non-zero exit code instead of writing bad output.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 120) {
  console.error(
    `ERROR: entry is ${charCount} characters, must be 1-120 characters.`,
  );
  process.exit(1);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${charCount} characters to ${outDir}/entry.txt`);
