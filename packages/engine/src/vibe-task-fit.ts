#!/usr/bin/env node
// Usage: node vibe-task-fit.js '[{"frequency":"weekly","minutes":30,"harm":"low","data_tools":["email"]}]'
// Takes one task or a list, in order. The skill leaves out "task" (free text must not reach a shell), so it prints task: null. Prints one task-fit result per task as JSON, in input order, each with its level title and its rank (1 = hand over first, from rankTasks).
// Reads only task-fit-data.json beside this file (our data, written by the build from content/).
import { readFileSync } from "node:fs";
import { type Allowed, checkTask, jsonArg, run } from "./script-input.js";
import { rankTasks, taskFitChecked } from "./task-fit-core.js";

run(() => {
  const data = JSON.parse(readFileSync(new URL("./task-fit-data.json", import.meta.url), "utf8")) as {
    inputs: Allowed;
    levelTitles: Record<string, string>;
  };
  const raw = jsonArg("the tasks");
  const out = (Array.isArray(raw) ? raw : [raw]).map((r, i) => {
    const t = checkTask(r, data.inputs, `task ${i + 1}`);
    const fit = taskFitChecked(t);
    return { task: t.task ?? null, ...fit, levelTitle: data.levelTitles[fit.levelId] ?? null, rank: 0 };
  });
  rankTasks(out).forEach((r, i) => { r.rank = i + 1; });
  return out;
});
