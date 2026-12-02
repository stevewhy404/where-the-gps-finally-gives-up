// Where the GPS Finally Gives Up — entry program (program/v1, node22).
// Writes ONE line (1-200 chars) to /output/entry.txt: the line a GPS says
// out loud at the moment it finally gives up on you.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The device speaks in its own flat, faintly passive-aggressive voice:
// it has watched the driver ignore turn after turn, and now it stops
// helping — not because it is lost, but because it chooses to hand the
// driver over to a stranger at a gas station instead.
const LINE =
  "You have ignored my last eleven turns. I know exactly where you are. Ask the gas station.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
// No trailing newline: the gate counts the file's characters, so the file
// holds exactly the line, nothing more.
writeFileSync(outPath, LINE, "utf8");
