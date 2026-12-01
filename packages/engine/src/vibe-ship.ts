#!/usr/bin/env node
// Usage: node vibe-ship.js '{"check/secrets-in-repo":"pass","concept/domain-and-https":"unsure"}'
// The maintain skill ships this same file as vibe-maintain.js, with the monthly list in its ship-data.json.
// One answer per item of the checklist in ship-data.json: pass, fail or unsure. Prints the go/no-go verdict and
// every item (critical first) with its title, severity, status and reason, as JSON.
// Reads only ship-data.json beside this file (our data, written by the build from content/).
import { readFileSync } from "node:fs";
import { checkShipAnswers, jsonArg, run } from "./script-input.js";
import { type ShipItem, shipVerdictChecked } from "./ship-check-core.js";

run(() => {
  const data = JSON.parse(readFileSync(new URL("./ship-data.json", import.meta.url), "utf8")) as {
    checklist: string;
    statuses: string[];
    items: (ShipItem & { title: string })[];
  };
  return { checklist: data.checklist, ...shipVerdictChecked(checkShipAnswers(jsonArg("the answers"), data.statuses), data.items) };
});
