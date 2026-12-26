// Two Drops Left — a passive-aggressive coffee machine note for make.fun.
// Writes one polite, pointed line (<=180 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const note =
  "Thank you for the two drops: my mug is now beautifully seasoned and completely empty. Whoever drank the plot, please brew the sequel.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", note, "utf8");
