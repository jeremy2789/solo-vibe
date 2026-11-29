#!/usr/bin/env node
// Usage: node vibe-pick.js '{"audience":"public","login":"one-role"}'. Prints the picker result as JSON.
// Reads only picker-data.json beside this file (our data, written by the build from content/).
import { readFileSync } from "node:fs";
import { type PickerData, pickChecked } from "./picker-core.js";
import { type Allowed, checkAnswers, jsonArg, run } from "./script-input.js";

run(() => {
  const data = JSON.parse(readFileSync(new URL("./picker-data.json", import.meta.url), "utf8")) as PickerData & { questions: Allowed };
  return pickChecked(checkAnswers(jsonArg("the answers"), data.questions), data);
});
