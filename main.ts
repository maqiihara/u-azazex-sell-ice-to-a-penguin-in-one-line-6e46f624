import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line that sells ice to a penguin. Gate: 1-199 characters, UTF-8.
// The pitch is 186 characters: it answers the penguin's real objection
// ("I already have ice") by selling convenience, flavour and ownership.
const ENTRY =
  "Your iceberg is free, but it never comes to you. This cube slides to your beak — pre-chilled, faintly fish-flavoured, shaped like a tiny throne. The first ice a penguin can actually own.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${ENTRY.length}`);
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
