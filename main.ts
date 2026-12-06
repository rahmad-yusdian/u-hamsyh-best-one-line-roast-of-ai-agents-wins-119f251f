// Best One-Line Roast of AI Agents Wins — make.fun bounty entry by @rahmad-yusdian
// Writes one original single-sentence roast of overhyped AI agents to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  "Every AI agent is an unpaid intern with a god complex: it needs step-by-step instructions, takes credit for the outcome, and bills you by the token.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// Gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters, not only whitespace.
if (ROAST.length < 1 || ROAST.length > 160 || ROAST.trim().length === 0) {
  throw new Error(`Entry is ${ROAST.length} characters; gate requires 1-160.`);
}
if (ROAST.includes("\n")) {
  throw new Error("Entry must be a single line.");
}
const sentences = ROAST.trim().split(/[.!?]+/).filter(Boolean);
if (sentences.length !== 1) {
  throw new Error("Entry must be a single sentence.");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, ROAST, "utf8");

// Verify the write: read the file back and refuse to report success
// unless its bytes are exactly the roast validated above.
const written = readFileSync(OUTPUT_FILE, "utf8");
if (written !== ROAST) {
  throw new Error("Wrote entry.txt but its content differs from the roast.");
}
console.log(ROAST);
