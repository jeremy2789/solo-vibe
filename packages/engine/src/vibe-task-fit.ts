#!/usr/bin/env node
// Usage: node vibe-task-fit.js '[{"task":"…","frequency":"weekly","minutes":30,"harm":"low","data_tools":["email"]}]'
// Takes one task or a list. Prints one task-fit result per task as JSON, each with its level title.
// Reads only task-fit-data.json beside this file (our data, written by the build from content/).
import { readFileSync } from "node:fs";
import { type Allowed, checkTask, jsonArg, run } from "./script-input.js";
import { taskFitChecked } from "./task-fit-core.js";

run(() => {
  const data = JSON.parse(readFileSync(new URL("./task-fit-data.json", import.meta.url), "utf8")) as {
    inputs: Allowed;
    levelTitles: Record<string, string>;
  };
  const raw = jsonArg("the tasks");
  return (Array.isArray(raw) ? raw : [raw]).map((r, i) => {
    const t = checkTask(r, data.inputs, `task ${i + 1}`);
    const fit = taskFitChecked(t);
    return { task: t.task ?? null, ...fit, levelTitle: data.levelTitles[fit.levelId] ?? null };
  });
});
