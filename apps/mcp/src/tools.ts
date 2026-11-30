import type { McpIndex } from "@vibe-to-prod/build";
import { pick } from "@vibe-to-prod/engine/picker";
import { taskFit } from "@vibe-to-prod/engine/task-fit";
import { PickerAnswers, TaskFitInput } from "@vibe-to-prod/schema";
import { z } from "zod";

// Tool inputs come from any MCP client, so they are validated here before use.
export const searchInput = z.strictObject({
  query: z.string().trim().min(1).max(200).describe("Words to search for, e.g. 'api key leaked'"),
  limit: z.int().min(1).max(20).default(5).describe("Most results to return (1-20)"),
});
export const getCheckInput = z.strictObject({
  id: z
    .string()
    .regex(/^(check\/)?[a-z0-9-]+$/)
    .describe("Check id, e.g. 'check/secrets-in-repo' or 'secrets-in-repo'"),
});

export const getChecklistInput = z.strictObject({
  id: z
    .string()
    .regex(/^(checklist\/)?[a-z0-9-]+$/)
    .describe("Checklist id, e.g. 'checklist/pre-launch' or 'pre-launch'"),
});

const count = (text: string, word: string) => text.split(word).length - 1;

/** Simple word-count ranking: title hits weigh most, then summary, then body. */
export function searchLessons(index: McpIndex, input: z.input<typeof searchInput>) {
  const { query, limit } = searchInput.parse(input);
  const words = query.toLowerCase().split(/\W+/).filter((w) => w.length > 1);
  return index.lessons
    .map((l) => {
      const [t, s, m] = [l.title.toLowerCase(), l.summary.toLowerCase(), l.markdown.toLowerCase()];
      const score = words.reduce((n, w) => n + 3 * count(t, w) + 2 * count(s, w) + count(m, w), 0);
      return { id: l.id, type: l.type, title: l.title, summary: l.summary, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))
    .slice(0, limit);
}

export function getCheck(index: McpIndex, input: z.input<typeof getCheckInput>) {
  const { id } = getCheckInput.parse(input);
  const full = id.startsWith("check/") ? id : `check/${id}`;
  return index.checks.find((c) => c.id === full) ?? null;
}

/** One checklist, items in order, each with its title and severity; concept and decision items carry their yes/no `ask`. */
export function getChecklist(index: McpIndex, input: z.input<typeof getChecklistInput>): McpIndex["checklists"][number] | null {
  const { id } = getChecklistInput.parse(input);
  const full = id.startsWith("checklist/") ? id : `checklist/${id}`;
  return index.checklists.find((c) => c.id === full) ?? null;
}

export function listChecks(index: McpIndex) {
  return index.checks.map(({ id, title, severity, stage, detect, concept }) => ({
    id,
    title,
    severity,
    stage,
    detection: "script" in detect ? "bundled script" : "guidance",
    concept,
  }));
}

// The engine wrappers validate with the same Zod schemas the SDK uses for these tools' input.
export const pickerInput = PickerAnswers;
export const taskFitInput = TaskFitInput;

/** The system design picker on the bundled content. `best: null` means: ask more questions. */
export function runPicker(index: McpIndex, input: z.input<typeof pickerInput>) {
  return pick(input, index.picker);
}

/** The task-fit check for one task, with the level title so the level is never a bare number. */
export function checkTaskFit(index: McpIndex, input: z.input<typeof taskFitInput>) {
  const fit = taskFit(input);
  return { ...fit, levelTitle: index.levels.find((l) => l.id === fit.levelId)?.title ?? null };
}
