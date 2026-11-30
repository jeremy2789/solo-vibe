// The go/no-go rule for a checklist (decision 0006). No imports, so the compiled file ships in the
// ship-check skill; ship-check.ts adds the Zod check for web and MCP.

export const severities = ["critical", "high", "medium", "low"] as const;
export type ShipSeverity = (typeof severities)[number];
export type ShipStatus = "pass" | "fail" | "unsure";
export type ShipVerdict = "not-yet" | "go-after-fixes" | "go";

/** One checklist item with its severity (from the check card, or the item's own for an ask). Extra fields pass through. */
export interface ShipItem {
  id: string;
  severity: ShipSeverity;
}

export type ShipResultItem<T extends ShipItem = ShipItem> = T & { status: ShipStatus; reason: string };

export interface ShipResult<T extends ShipItem = ShipItem> {
  verdict: ShipVerdict;
  /** Every item: critical first, then high, medium, low; checklist order within a severity. */
  items: ShipResultItem<T>[];
}

// A failed critical or high item, or an unsure critical one, blocks launch. Medium and low never do.
const blocks = (status: ShipStatus, severity: ShipSeverity) =>
  (status === "fail" && (severity === "critical" || severity === "high")) || (status === "unsure" && severity === "critical");

function reason(status: ShipStatus, severity: ShipSeverity): string {
  if (status === "pass") return "Done.";
  if (status === "fail") return blocks(status, severity) ? `Not done, and it is ${severity}: fix it before you launch.` : "Not done: fix it soon. It does not block launch.";
  if (blocks(status, severity)) return "Not sure, and it is critical: find out before you launch.";
  return severity === "high" ? "Not sure: find out before you launch. If it is not done, fix it first." : "Not sure: check it when you can. It does not block launch.";
}

/**
 * Same answers, same verdict. `answers` must hold every item id and nothing else; it throws a
 * plain error otherwise, so a skipped item is never read as done.
 */
export function shipVerdictChecked<T extends ShipItem>(answers: Record<string, ShipStatus>, items: readonly T[]): ShipResult<T> {
  const known = new Set(items.map((i) => i.id));
  const unknown = Object.keys(answers).filter((k) => !known.has(k));
  if (unknown.length > 0) throw new Error(`not on this checklist: ${unknown.join(", ")}`);
  const missing = items.filter((i) => !Object.hasOwn(answers, i.id)).map((i) => i.id);
  if (missing.length > 0) throw new Error(`answer every item; missing: ${missing.join(", ")}`);
  const out = items
    .map((i) => {
      const status = answers[i.id] ?? "unsure";
      return { ...i, status, reason: reason(status, i.severity) };
    })
    .sort((a, b) => severities.indexOf(a.severity) - severities.indexOf(b.severity)); // stable: keeps checklist order
  const verdict: ShipVerdict = out.some((r) => blocks(r.status, r.severity)) ? "not-yet" : out.some((r) => r.status !== "pass") ? "go-after-fixes" : "go";
  return { verdict, items: out };
}
