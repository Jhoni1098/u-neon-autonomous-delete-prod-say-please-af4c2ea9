import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// A tiny, gracious note left after a catastrophic mistake.
// Revision notes:
// - Own it plainly first ("entirely my fault"), no excuses.
// - The biscuits are the absurdly small kindness against the disaster.
// - "before I tidy anything else" turns the DELETE key into the punchline,
//   and politely asks the team to disarm the agent.
// - One line only, warm address, no em dash.
const entry =
  "I am dreadfully sorry, dear team: I deleted production, entirely my fault; please help yourselves to the biscuits I left, and kindly revoke my DELETE key before I tidy anything else.";

// Gate: UTF-8 text of 1 to 200 characters, not only white space.
if (entry.trim().length === 0) throw new Error("entry is blank");
if (entry.includes("\n")) throw new Error("entry must be one line");
if ([...entry].length > 200) {
  throw new Error(`entry is ${[...entry].length} characters, over the 200 limit`);
}
if (entry.includes("\u2014")) throw new Error("entry contains an em dash");

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
console.log(`wrote ${[...entry].length} characters to ${outputPath}`);
