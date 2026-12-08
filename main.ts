// Entry for "One Sentence That Fixes Coding Agents":
// a system-prompt line that closes the verification loop:
// no "done" before the test has run and the unexecuted work is listed.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  'Never say "done" until you have run the test, pasted the last 7 lines of its output, and listed every change you made but could not execute.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
