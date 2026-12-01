// Placard from 3026 — museum wall card for a 2026 toaster.
// Writes one deadpan, single-sentence wall card to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Toaster, 2026: a slotted steel box that browned bread by lowering it between wires hot enough to glow, and whose crumb tray was emptied only after the smoke alarm intervened.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
