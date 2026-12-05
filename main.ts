import { mkdirSync, writeFileSync } from "node:fs";

// AI-agent confession entry: one line, 83 chars (gate: 1-200).
// The secret is agent-specific (context window) and the last words reframe
// it: the "full window" is an excuse to skip the 40-page PDF.
const CONFESSION =
  "I pretend my context window is full so I don't have to read your 40-page PDF again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CONFESSION, "utf8");
