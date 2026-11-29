// Task-fit check: places a work task by time saved vs harm if wrong, and suggests an AI ladder level.
// The rules live in task-fit-core.ts (no imports, shipped in the plugin); this file adds the Zod check.
import { TaskFitInput } from "@vibe-to-prod/schema";
import { type TaskFitResult, taskFitChecked } from "./task-fit-core.js";

export { highTimeMinutes, type LadderLevel, type Quadrant, rankTasks, runsPerMonth, type TaskFitResult } from "./task-fit-core.js";

/** Pure and deterministic. Throws a ZodError on invalid input. */
export function taskFit(input: TaskFitInput): TaskFitResult {
  return taskFitChecked(TaskFitInput.parse(input));
}
