#!/usr/bin/env node
// Usage: node vibe-scan.js [folder]. Prints the findings as JSON. Reads files only; runs nothing.
import { resolve } from "node:path";
import { readRepo } from "./read-repo.js";
import { scanRepo } from "./scan.js";

const root = resolve(process.argv[2] ?? ".");
const snapshot = readRepo(root);
const findings = scanRepo(snapshot);
process.stdout.write(
  `${JSON.stringify({ root, filesScanned: snapshot.files.length, truncated: snapshot.truncated, skipped: snapshot.skipped, findings }, null, 2)}\n`,
);
