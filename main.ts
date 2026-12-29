// Balanced brackets checker — byte-exact.
//
// Reads the one .in file in MAKEFUN_INPUT_DIR (fallback /input) and writes
// the matching .out file in MAKEFUN_OUTPUT_DIR (fallback /output).
//
// A line ends at an LF and nowhere else. Only the six bytes ( ) [ ] { }
// count, wherever they stand; every other byte is ignored, so UTF-8 text,
// emoji, a byte-order mark and NUL bytes need no decoding at all. A line is
// balanced when every opener is closed by the matching kind later on the
// same line, closers in reverse order of opening. A line with no bracket
// is balanced. The answer is one lowercase true/false per input line, each
// followed by an LF, compared byte for byte.
//
// The scan is a single pass over the raw bytes with an explicit stack of
// expected closers, so nests 10,800 deep and 500,000-line files are fine.

import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const name = readdirSync(inputDir).find((entry) => entry.endsWith(".in"));
const data = readFileSync(inputDir + "/" + name);

// Expected closer for each opener byte; 0 for every other byte.
const closerFor = new Uint8Array(256);
closerFor[40] = 41; // ( -> )
closerFor[91] = 93; // [ -> ]
closerFor[123] = 125; // { -> }

const answers = [];
// One flat typed stack sized to the whole input: the deepest possible nest
// is the file itself, so no push/pop resizing ever happens mid-scan.
const stack = new Uint8Array(data.length);
let depth = 0;
let balanced = true;
let lineHasBytes = false;

for (let i = 0; i < data.length; i++) {
  const byte = data[i];
  if (byte === 10) {
    // LF: the line ends here.
    answers.push(balanced && depth === 0 ? "true\n" : "false\n");
    depth = 0;
    balanced = true;
    lineHasBytes = false;
    continue;
  }
  lineHasBytes = true;
  if (!balanced) {
    continue;
  }
  const closer = closerFor[byte];
  if (closer !== 0) {
    stack[depth++] = closer;
  } else if (byte === 41 || byte === 93 || byte === 125) {
    if (depth === 0 || stack[--depth] !== byte) {
      balanced = false;
    }
  }
}

// The brief ends every line with an LF, the last one too; a trailing line
// without one is still answered rather than dropped.
if (lineHasBytes) {
  answers.push(balanced && depth === 0 ? "true\n" : "false\n");
}

writeFileSync(outputDir + "/" + name.replace(/\.in$/, ".out"), answers.join(""));
