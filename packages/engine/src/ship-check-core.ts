// The go/no-go rule for a checklist (decision 0006). Type imports only, so the compiled file ships in
// the ship-check skill; ship-check.ts adds the Zod check for web and MCP.
import type { Lang } from "@vibe-to-prod/schema";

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

const phrases: Record<Lang, { done: string; blockFail: (severity: string) => string; fail: string; blockUnsure: string; unsureHigh: string; unsure: string; severity: Record<ShipSeverity, string> }> = {
  en: {
    done: "Done.",
    blockFail: (s) => `Not done, and it is ${s}: fix it before you launch.`,
    fail: "Not done: fix it soon. It does not block launch.",
    blockUnsure: "Not sure, and it is critical: find out before you launch.",
    unsureHigh: "Not sure: find out before you launch. If it is not done, fix it first.",
    unsure: "Not sure: check it when you can. It does not block launch.",
    severity: { critical: "critical", high: "high", medium: "medium", low: "low" },
  },
  vi: {
    done: "Đã xong.",
    blockFail: (s) => `Chưa xong, và mức độ là ${s}: hãy sửa trước khi ra mắt.`,
    fail: "Chưa xong: hãy sửa sớm. Mục này không chặn việc ra mắt.",
    blockUnsure: "Chưa chắc, và mức độ là nghiêm trọng: hãy tìm hiểu rõ trước khi ra mắt.",
    unsureHigh: "Chưa chắc: hãy tìm hiểu rõ trước khi ra mắt. Nếu chưa xong, hãy sửa trước.",
    unsure: "Chưa chắc: hãy kiểm tra khi có thể. Mục này không chặn việc ra mắt.",
    severity: { critical: "nghiêm trọng", high: "cao", medium: "trung bình", low: "thấp" },
  },
};

function reason(status: ShipStatus, severity: ShipSeverity, lang: Lang): string {
  const p = phrases[lang];
  if (status === "pass") return p.done;
  if (status === "fail") return blocks(status, severity) ? p.blockFail(p.severity[severity]) : p.fail;
  if (blocks(status, severity)) return p.blockUnsure;
  return severity === "high" ? p.unsureHigh : p.unsure;
}

/**
 * Same answers, same verdict. `answers` must hold every item id and nothing else; it throws a
 * plain error otherwise, so a skipped item is never read as done. `lang` only changes the reason lines.
 */
export function shipVerdictChecked<T extends ShipItem>(answers: Record<string, ShipStatus>, items: readonly T[], lang: Lang = "en"): ShipResult<T> {
  const known = new Set(items.map((i) => i.id));
  const unknown = Object.keys(answers).filter((k) => !known.has(k));
  if (unknown.length > 0) throw new Error(`not on this checklist: ${unknown.join(", ")}`);
  const missing = items.filter((i) => !Object.hasOwn(answers, i.id)).map((i) => i.id);
  if (missing.length > 0) throw new Error(`answer every item; missing: ${missing.join(", ")}`);
  const out = items
    .map((i) => {
      const status = answers[i.id] ?? "unsure";
      return { ...i, status, reason: reason(status, i.severity, lang) };
    })
    .sort((a, b) => severities.indexOf(a.severity) - severities.indexOf(b.severity)); // stable: keeps checklist order
  const verdict: ShipVerdict = out.some((r) => blocks(r.status, r.severity)) ? "not-yet" : out.some((r) => r.status !== "pass") ? "go-after-fixes" : "go";
  return { verdict, items: out };
}
