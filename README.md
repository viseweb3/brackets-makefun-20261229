# Balanced brackets checker — byte-exact

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/viseweb3/brackets-makefun-20261229/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/leaderboard)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc/viseweb3/brackets-makefun-20261229/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc)

Node 22 program (`main.ts`, plain JavaScript, standard library only) that
answers, for each line of the input, whether its brackets `( ) [ ] { }`
are balanced: every opener closed by the matching kind later on the same
line, closers in reverse order of opening.

## How it works

- Reads the one `.in` file in `MAKEFUN_INPUT_DIR` (fallback `/input`) and
  writes the matching `.out` file in `MAKEFUN_OUTPUT_DIR` (fallback
  `/output`), always creating the output file.
- A line ends at an LF and nowhere else, so empty lines anywhere count
  and no other separator character ends a line.
- Only the six bracket bytes count, wherever they stand — inside quotes,
  after a backslash, in comments or tags. Every other byte is ignored,
  so the input is scanned raw with no UTF-8 decoding: emoji, other
  scripts, a byte-order mark and NUL bytes cannot affect the answer.
- One pass with an explicit stack of expected closers, so nests 10,800
  deep never touch the call stack and a 500,000-line file is one scan.
- The answer is one lowercase `true` or `false` per input line, each
  followed by an LF, byte for byte.

## Run

```sh
MAKEFUN_INPUT_DIR=/input MAKEFUN_OUTPUT_DIR=/output node main.ts
```
