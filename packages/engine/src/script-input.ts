// Hand checks for the JSON the agent passes to the plugin's picker and task-fit scripts. That JSON
// is untrusted, and the scripts can't load Zod (Node built-ins only), so these mirror the Zod
// schemas in @vibe-to-prod/schema; script-input.test.ts keeps the two in step. Type imports only.
import type { PickerAnswers, TaskFitInput } from "@vibe-to-prod/schema";

/** The allowed answers per field, from the data file the build writes beside the script. */
export type Allowed = Record<string, readonly string[]>;

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

function oneOf(name: string, v: unknown, allowed: readonly string[] | undefined): string {
  if (typeof v !== "string" || !allowed?.includes(v)) throw new Error(`${name} must be one of: ${allowed?.join(", ") ?? "(none)"}`);
  return v;
}

function listOf(name: string, v: unknown, allowed: readonly string[] | undefined, unique: boolean): string[] {
  if (!Array.isArray(v)) throw new Error(`${name} must be a list, like ["${allowed?.[0] ?? ""}"]`);
  const list = v.map((x) => oneOf(name, x, allowed));
  if (unique && new Set(list).size !== list.length) throw new Error(`${name}: list each one once`);
  return list;
}

/** Picker answers: every key a known question, every answer one it allows; `connects` takes a list. */
export function checkAnswers(raw: unknown, questions: Allowed): PickerAnswers {
  if (!isObject(raw)) throw new Error('answers must be a JSON object, like {"audience":"public"}');
  const out: Record<string, string | string[]> = {};
  for (const [k, v] of Object.entries(raw)) {
    if (!Object.hasOwn(questions, k)) throw new Error(`unknown question "${k}"; use: ${Object.keys(questions).join(", ")}`);
    // The only multi-choice question, as in the PickerAnswers schema.
    out[k] = k === "connects" ? listOf(k, v, questions[k], false) : oneOf(k, v, questions[k]);
  }
  return out as PickerAnswers;
}

const taskKeys = ["task", "frequency", "minutes", "harm", "data_tools"];

/** One task for the task-fit check; `data_tools` defaults to [] (you paste everything in). */
export function checkTask(raw: unknown, allowed: Allowed, name = "task"): TaskFitInput {
  if (!isObject(raw)) throw new Error(`${name} must be a JSON object, like {"frequency":"weekly","minutes":30,"harm":"low"}`);
  for (const k of Object.keys(raw)) if (!taskKeys.includes(k)) throw new Error(`${name}: unknown field "${k}"; use: ${taskKeys.join(", ")}`);
  const { task, minutes } = raw;
  if (task !== undefined && (typeof task !== "string" || task.length > 200)) throw new Error(`${name}: task must be text of 200 characters or fewer`);
  if (typeof minutes !== "number" || !Number.isFinite(minutes) || minutes <= 0 || minutes > 1440) {
    throw new Error(`${name}: minutes must be a number above 0 and at most 1440`);
  }
  const out = {
    frequency: oneOf(`${name}: frequency`, raw.frequency, allowed.frequency),
    minutes,
    harm: oneOf(`${name}: harm`, raw.harm, allowed.harm),
    data_tools: raw.data_tools === undefined ? [] : listOf(`${name}: data_tools`, raw.data_tools, allowed.data_tools, true),
  };
  return (task === undefined ? out : { task, ...out }) as TaskFitInput;
}

/** Runs a script body: prints its result as JSON, or a plain error on stderr with exit code 1. */
export function run(body: () => unknown): void {
  try {
    process.stdout.write(`${JSON.stringify(body(), null, 2)}\n`);
  } catch (e) {
    process.stderr.write(`error: ${e instanceof Error ? e.message : String(e)}\n`);
    process.exitCode = 1;
  }
}

/** Parses the first command-line argument as JSON, naming what was expected if it is missing or broken. */
export function jsonArg(what: string): unknown {
  const arg = process.argv[2];
  if (arg === undefined) throw new Error(`pass ${what} as one JSON argument`);
  try {
    return JSON.parse(arg);
  } catch {
    throw new Error(`${what} is not valid JSON`);
  }
}
