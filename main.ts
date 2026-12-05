// Planet Earth v2.0 Patch Notes — make.fun one-liner entry.
// The judge compares the text itself, so this program has one job:
// write that exact text to /output/entry.txt, byte-for-byte, every run.
// Craft: all three changelog beats in one line — a fix everyone wanted,
// a regression nobody asked for, and a known issue still shipping.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `v2.0: fixed the bug where Mondays lasted 48 hours; regression: pigeons now unionised and demanding weekends; known issue: humans still running on legacy firmware.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
