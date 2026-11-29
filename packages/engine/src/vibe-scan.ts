#!/usr/bin/env node
// Usage: node vibe-scan.js [folder]. Prints the findings as JSON. Reads files only; runs nothing.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { readRepo } from "./read-repo.js";
import { type ScanData, scanRepo } from "./scan.js";

// Our own data, not the user's: expects scan-data.json beside this file. Only the plugin folder has it
// (the build writes it there from content/), so run the copy in plugin/skills/review/scripts/.
const data = JSON.parse(readFileSync(new URL("./scan-data.json", import.meta.url), "utf8")) as ScanData;
const root = resolve(process.argv[2] ?? ".");
const snapshot = readRepo(root);
const findings = scanRepo(snapshot, data);
process.stdout.write(
  `${JSON.stringify({ root, filesScanned: snapshot.files.length, truncated: snapshot.truncated, skipped: snapshot.skipped, findings }, null, 2)}\n`,
);
