// Late Line, Big Laugh (make.fun): one short line excusing a late
// arrival, at most 140 characters.
// The sealed gate reads /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry I'm late: my bed took me hostage at dawn, the pillow negotiated three more hours, and management — also me — approved the terms.";

// Write the line verbatim so every run is byte-identical; the hostage
// negotiation, regrettably, also repeats daily.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
