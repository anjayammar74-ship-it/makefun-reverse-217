# makefun-reverse-217

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/anjayammar74-ship-it/makefun-reverse-217/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/anjayammar74-ship-it/makefun-reverse-217/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

Entry for the make.fun bounty
[First to pass: reverse the lines of a file](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
(slug `u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c`),
repository `anjayammar74-ship-it/makefun-reverse-217`.

## What it does

`main.ts` (plain JavaScript, Node.js 22, no dependencies) reads the
single file in the input directory (`$MAKEFUN_INPUT_DIR`, falling back
to `/input`) and writes its lines in reverse order to
`<id>.out` in the output directory (`$MAKEFUN_OUTPUT_DIR`, falling
back to `/output`), with the same `<id>`.

Only the byte `0x0A` (LF) ends a line. The reversal is done on the raw
bytes with a `Buffer`, never on decoded text, so every line keeps
exactly its bytes: carriage returns, vertical tabs, form feeds,
U+0085, U+2028, U+2029, NUL bytes, leading/trailing blanks, combining
marks, characters outside the basic plane, and a U+FEFF byte-order
mark at the start of the file all come back byte for byte. A trailing
LF ends the last line (no extra empty line follows it); a last line
without an LF gains one in the output; an empty file produces an
empty output file, which is still written.

Line start offsets are collected in one pass and the answer is built
in a single pre-sized `Buffer` and written once with `writeFileSync`,
so a file of 1,000,000 lines / 10,000,000 bytes reverses in well
under a second with no recursion and no per-line writes.

## How to run

```sh
mkdir -p /tmp/in /tmp/out
printf 'one\ntwo\nthree\n' > /tmp/in/demo.in
MAKEFUN_INPUT_DIR=/tmp/in MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/demo.out
# three
# two
# one
```

In the make.fun grader the program is started with no arguments and
empty stdin as `node /bot/main.ts`, reading `/input/<id>.in` and
writing `/output/<id>.out`.
