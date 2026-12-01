// Team time-saved totals (V0.3 Step 4). No imports, like the other cores; team-log.ts adds the Zod
// check. The log comes from browser storage, so every entry is checked again here by hand and must
// match the TeamLogEntry schema exactly (team-log.test.ts holds both to the same cases).

/** One logged run: a playbook id, a calendar date (YYYY-MM-DD) and whole minutes saved. */
export interface LogEntry {
  playbook: string;
  date: string;
  minutes: number;
}

export interface TeamTotals {
  total: number;
  /** Most minutes first, then id. */
  byPlaybook: { id: string; minutes: number; runs: number }[];
  /** Newest month (YYYY-MM) first. */
  byMonth: { month: string; minutes: number }[];
}

export const maxEntries = 10_000;
export const maxMinutes = 1440;

const playbookId = /^playbook\/[a-z0-9]+(?:-[a-z0-9]+)*$/;
const dateShape = /^\d{4}-\d{2}-\d{2}$/;

function realDate(s: string): boolean {
  if (!dateShape.test(s)) return false;
  const y = Number(s.slice(0, 4));
  const m = Number(s.slice(5, 7));
  const d = Number(s.slice(8, 10));
  const leap = y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);
  const days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1];
  return days !== undefined && d >= 1 && d <= days;
}

/** True for a well-formed entry: playbook id shape, a real date, minutes an integer in 1..1440. */
export function isLogEntry(x: unknown): x is LogEntry {
  if (typeof x !== "object" || x === null) return false;
  const { playbook, date, minutes } = x as Record<string, unknown>;
  return (
    typeof playbook === "string" &&
    playbookId.test(playbook) &&
    typeof date === "string" &&
    realDate(date) &&
    typeof minutes === "number" &&
    Number.isInteger(minutes) &&
    minutes >= 1 &&
    minutes <= maxMinutes
  );
}

/** Keeps the first `maxEntries` well-formed entries, as plain copies (extra fields dropped). */
export function checkedLog(entries: unknown): LogEntry[] {
  if (!Array.isArray(entries)) return [];
  const out: LogEntry[] = [];
  for (const e of entries) {
    if (out.length >= maxEntries) break;
    if (isLogEntry(e)) out.push({ playbook: e.playbook, date: e.date, minutes: e.minutes });
  }
  return out;
}

/** Totals per playbook and per month. Entries with an unknown playbook id or bad fields don't count. */
export function teamTotalsChecked(entries: readonly LogEntry[], knownPlaybooks: readonly string[]): TeamTotals {
  const known = new Set(knownPlaybooks);
  const byPlaybook = new Map<string, { id: string; minutes: number; runs: number }>();
  const byMonth = new Map<string, number>();
  let total = 0;
  for (const e of checkedLog(entries)) {
    if (!known.has(e.playbook)) continue;
    total += e.minutes;
    const p = byPlaybook.get(e.playbook) ?? { id: e.playbook, minutes: 0, runs: 0 };
    p.minutes += e.minutes;
    p.runs += 1;
    byPlaybook.set(e.playbook, p);
    const month = e.date.slice(0, 7);
    byMonth.set(month, (byMonth.get(month) ?? 0) + e.minutes);
  }
  return {
    total,
    byPlaybook: [...byPlaybook.values()].sort((a, b) => b.minutes - a.minutes || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)),
    byMonth: [...byMonth]
      .map(([month, minutes]) => ({ month, minutes }))
      .sort((a, b) => (a.month < b.month ? 1 : a.month > b.month ? -1 : 0)),
  };
}

/** CSV with header `playbook,date,minutes`. Only well-formed entries, so no field ever needs quoting. */
export function toCsvChecked(entries: readonly LogEntry[]): string {
  const rows = checkedLog(entries).map((e) => `${e.playbook},${e.date},${e.minutes}`);
  return `${["playbook,date,minutes", ...rows].join("\r\n")}\r\n`;
}
