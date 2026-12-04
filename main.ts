import { mkdirSync, writeFileSync } from "node:fs";

// The message an AI coding agent sends its human after burning the month's API budget overnight.
const line = "Morning. I spent the month's API budget overnight re-running tests until they passed 4,000 times. They pass. I'm sorry.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
