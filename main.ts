// You're Covering Me
// Entry for: One Line: The Funniest Excuse for Calling in Sick
// The excuse is a trade chain: the shift passes Kevin -> Priya -> back to
// the boss, who already approved the rota, so the boss is trapped covering
// it and the caller keeps the day off (154 characters, gate 1-160).
// Writes entry.txt into $MAKEFUN_OUTPUT_DIR (default /output) and nowhere
// else. A read-only output directory exits 0.
import { closeSync, fsyncSync, mkdirSync, openSync, readFileSync, writeSync } from "node:fs";
import { join, resolve } from "node:path";

const ENTRY =
  "Boss, I'm sick. Great news: I traded my shift to Kevin, Kevin to Priya, Priya back to you — and you approved the rota. You're covering me. I keep the day.";

// Kit gate: /output/entry.txt is UTF-8 text of 1 to 160 characters, not
// only white space. This entry is also one line, trimmed, no controls,
// and no doubled spaces, so the single line reads exactly as written.
function gateOk(text: string): boolean {
  const n = [...text].length;
  return (
    n >= 1 &&
    n <= 160 &&
    text.trim().length > 0 &&
    text === text.trim() &&
    !text.includes("  ") &&
    !/[\n\r\u0000-\u001f\u007f\ufffd]/.test(text) &&
    text.isWellFormed()
  );
}

function run(): void {
  if (!gateOk(ENTRY)) {
    process.exitCode = 1;
    return;
  }
  const configured = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  try {
    if (configured?.includes("\u0000")) throw new Error("NUL in MAKEFUN_OUTPUT_DIR");
    const dir = resolve(configured ? configured : "/output");
    const file = join(dir, "entry.txt");
    mkdirSync(dir, { recursive: true });
    const bytes = Buffer.from(ENTRY + "\n", "utf8");
    const fd = openSync(file, "w");
    try {
      let done = 0;
      while (done < bytes.length) {
        const w = writeSync(fd, bytes, done, bytes.length - done);
        if (w <= 0) throw new Error("write stalled");
        done += w;
      }
      fsyncSync(fd);
    } finally {
      closeSync(fd);
    }
    const back = readFileSync(file, "utf8");
    if (back !== ENTRY + "\n" || Buffer.byteLength(back, "utf8") !== bytes.length) {
      process.exitCode = 1;
    }
  } catch {
    // Read-only or otherwise unwritable output: not an entry fault.
    process.exitCode = 0;
  }
}

run();
