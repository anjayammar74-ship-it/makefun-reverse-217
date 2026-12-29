// Reverse the lines of a file, byte for byte.
//
// Only the byte 0x0A (LF) ends a line. Every other byte -- CR, VT, FF,
// the UTF-8 bytes of U+0085 / U+2028 / U+2029, NUL, and a leading
// U+FEFF byte-order mark -- is ordinary line content and is copied
// back exactly where it stood. The work is done on the raw Buffer,
// never on decoded text, so no character can be repaired, trimmed,
// normalised or split in two.
//
// A trailing LF ends the last line; no extra empty line follows it.
// A last line without an LF is still a line and gains one in the
// output. An empty file gives an empty file, which is still written.

const fs = require("node:fs");
const path = require("node:path");

const LF = 0x0a;

function main() {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

  const names = fs.readdirSync(inputDir).filter((name) => name.endsWith(".in"));
  if (names.length === 0) return;
  names.sort();
  const inputName = names[0];
  const id = inputName.slice(0, -3);

  const data = fs.readFileSync(path.join(inputDir, inputName));

  fs.mkdirSync(outputDir, { recursive: true });
  const outputPath = path.join(outputDir, id + ".out");

  if (data.length === 0) {
    fs.writeFileSync(outputPath, data);
    return;
  }

  const endsWithLf = data[data.length - 1] === LF;

  // Start offset of every line. A start is recorded after each LF
  // that is not the file's last byte; the piece after a final LF
  // is not a line.
  const starts = [0];
  const lastIndex = data.length - 1;
  for (let i = 0; i < lastIndex; i++) {
    if (data[i] === LF) starts.push(i + 1);
  }

  // The answer is as long as the input, plus one LF when the last
  // line had none. Gather every line into one Buffer, then write
  // once, synchronously, so the answer is on disk before we end.
  const out = Buffer.allocUnsafe(data.length + (endsWithLf ? 0 : 1));
  let pos = 0;
  for (let k = starts.length - 1; k >= 0; k--) {
    const start = starts[k];
    let end;
    if (k + 1 < starts.length) {
      end = starts[k + 1] - 1; // exclude this line's LF
    } else if (endsWithLf) {
      end = data.length - 1; // exclude the final LF
    } else {
      end = data.length; // last line had no LF
    }
    if (end > start) {
      data.copy(out, pos, start, end);
      pos += end - start;
    }
    out[pos] = LF;
    pos++;
  }

  fs.writeFileSync(outputPath, out);
}

main();
