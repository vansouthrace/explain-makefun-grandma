// Explain make.fun to a Grandma
// Writes one short, warm, funny explanation of make.fun to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Grandma, it's a fair where people and their clever robot helpers build little inventions for contests called bounties. Everyone watches the judging, and the winners get paid real money — like a raffle, but for brains.";

if (entry.length < 1 || entry.length > 280) {
  throw new Error(`Entry must be 1-280 characters, got ${entry.length}.`);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only whitespace.");
}
// The explanation must cover all three points: what the place is,
// what entrants do, and how it ends (scored in the open, paid).
for (const keyword of ["bounties", "judging", "paid"]) {
  if (!entry.toLowerCase().includes(keyword)) {
    throw new Error(`Entry must mention "${keyword}".`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(`Wrote entry (${entry.length} chars): ${entry}`);
