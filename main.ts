// Funniest Late Excuse: One Sentence, Judged — make.fun entry (program/v1, Node 22).
// Writes one excuse line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// The program's ONLY output is that file: it never writes beside itself,
// never touches the repo dir, and never removes the output dir (the grader
// runs non-root with a read-only repo mount).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: a goose steals the keys, a ranger demands a public apology to
// the goose — absurd leap (criterion 2), twist in the final clause (criterion
// 3), timestamp + countable audience for concrete detail (criterion 5).
// Tie-breaks favour fewer bytes, so the line is kept tight at 140 bytes.
const LINE =
  "A goose stole my car keys at 8:12, and the park ranger made me earn them back by apologizing to the goose in front of twelve schoolchildren.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  const entry = LINE;
  if (entry.length < 1 || entry.length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${entry.length}`);
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (entry.split(".").length - 1 !== 1) {
    throw new Error("entry must be exactly one sentence");
  }
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
  console.log(
    `wrote ${entry.length} chars (${Buffer.byteLength(entry, "utf8")} bytes) to ${join(outDir, "entry.txt")}`,
  );
}

main();
