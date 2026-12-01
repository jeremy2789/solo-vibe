// Team time-saved log: totals, CSV export and reading the stored log. The rules live in
// team-log-core.ts (no imports); this file adds the Zod check from @vibe-to-prod/schema.
import { TeamLogEntry, TeamPlaybooks } from "@vibe-to-prod/schema";
import { type LogEntry, maxEntries, type TeamTotals, teamTotalsChecked, toCsvChecked } from "./team-log-core.js";

export { isLogEntry, type LogEntry, maxEntries, maxMinutes, type TeamTotals } from "./team-log-core.js";

/**
 * The stored log, as the parsed value or the raw JSON string. Returns only valid entries (playbook
 * id shape, real date, whole minutes 1..1440), the first 10,000 at most. Anything else gives [].
 */
export function parseLog(json: unknown): LogEntry[] {
  let value = json;
  if (typeof json === "string") {
    try {
      value = JSON.parse(json);
    } catch {
      return [];
    }
  }
  if (!Array.isArray(value)) return [];
  const out: LogEntry[] = [];
  for (const e of value) {
    if (out.length >= maxEntries) break;
    const r = TeamLogEntry.safeParse(e);
    if (r.success) out.push(r.data);
  }
  return out;
}

/** Pure. Drops entries with an unknown playbook id or bad fields; throws a ZodError if `knownPlaybooks` is not a list of playbook ids. */
export function teamTotals(entries: readonly LogEntry[], knownPlaybooks: readonly string[]): TeamTotals {
  return teamTotalsChecked(parseLog(entries), TeamPlaybooks.parse(knownPlaybooks));
}

/** CSV text with header `playbook,date,minutes` and CRLF line ends; invalid entries are left out. */
export function toCsv(entries: readonly LogEntry[]): string {
  return toCsvChecked(parseLog(entries));
}
