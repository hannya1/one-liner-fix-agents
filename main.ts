// One Sentence That Fixes Coding Agents
// Entry: a system-prompt line for AI coding agents (under 200 characters)
// that targets a real failure mode — the hallucinated API: an agent calling
// functions, flags or APIs it has never seen, invented from pattern memory.
// The program writes the line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt) and validates it against the gate:
// UTF-8 text, 1-200 characters, a single line, not only whitespace.
import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "Never call a function, flag, or API you have not seen in this repo or its installed docs; if it is not there, read the real docs before using it.";

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (/[\u0000-\u001f]/.test(line)) {
    throw new Error("entry must not contain control characters");
  }
  if (line.length > 200) {
    throw new Error(`entry is ${line.length} chars, over the 200-char cap`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
validate(LINE);
fs.mkdirSync(outDir, { recursive: true });
const target = path.join(outDir, "entry.txt");
fs.writeFileSync(target, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${target}`);
console.log(LINE);
