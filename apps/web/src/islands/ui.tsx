import { type ReactNode, useEffect, useRef, useState } from "react";
import { clientDict } from "../i18n";

const box = "block min-h-14 w-full rounded border p-4 text-left transition-colors active:translate-y-px";
export const btn = "btn";

/** One tap answer. Chosen answers are marked by border, tint AND a check mark, never colour alone. */
export function Choice({ on, onPick, children, note }: { on: boolean; onPick: () => void; children: ReactNode; note?: string }) {
	return (
		<button type="button" aria-pressed={on} onClick={onPick} className={`${box} ${on ? "border-2 border-accent bg-tint" : "border-line bg-card hover:border-accent hover:bg-tint active:bg-press"}`}>
			<span className="font-semibold text-ink">{on ? "✓ " : ""}{children}</span>
			{note && <span className="block text-muted">{note}</span>}
		</button>
	);
}

export function Primary({ children, onClick, href }: { children: ReactNode; onClick?: () => void; href?: string }) {
	const c = "btn btn-primary";
	return href ? <a href={href} className={c}>{children}</a> : <button type="button" onClick={onClick} className={c}>{children}</button>;
}
export function Ghost({ children, onClick }: { children: ReactNode; onClick: () => void }) {
	return <button type="button" onClick={onClick} className="btn btn-ghost">{children}</button>;
}
export function Quiet({ children, onClick }: { children: ReactNode; onClick: () => void }) {
	return <button type="button" onClick={onClick} className="btn btn-quiet">{children}</button>;
}

/** Heading that takes focus when the step changes, so screen reader and keyboard users land on the new question. */
let seenHeading = false; // the island's first heading must not steal focus on load; later ones are new steps
export function StepHeading({ children, step }: { children: ReactNode; step: unknown }) {
	const ref = useRef<HTMLHeadingElement>(null);
	// biome-ignore lint/correctness/useExhaustiveDependencies: refocus only when the step changes
	useEffect(() => {
		if (seenHeading) ref.current?.focus();
		seenHeading = true;
	}, [step]);
	return <h2 ref={ref} tabIndex={-1} className="step-in text-3xl outline-none">{children}</h2>;
}

/** "Step 2 of 7" plus one segment per step, so people see how short it is. */
export function Progress({ at, of, extra }: { at: number; of: number; extra?: ReactNode }) {
	return (
		<div className="mt-6">
			<div className="flex flex-wrap items-center justify-between gap-x-4">
				<p className="text-muted">{clientDict().quiz.step(at, of)}</p>
				{extra}
			</div>
			<div className="mt-2 flex gap-1" aria-hidden="true">
				{Array.from({ length: of }, (_, i) => (
					// biome-ignore lint/suspicious/noArrayIndexKey: fixed-length segments, never reordered
					<div key={i} className={`h-2 flex-1 rounded-sm ${i < at ? "bg-accent" : "bg-line"}`} />
				))}
			</div>
		</div>
	);
}

export function CopyLine({ text }: { text: string }) {
	const t = clientDict().common;
	const [msg, setMsg] = useState("");
	return (
		<div>
			<code className="block overflow-x-auto rounded border border-line bg-card p-3 text-base">{text}</code>
			<button
				type="button"
				className="btn btn-ghost mt-3"
				onClick={async () => {
					try { await navigator.clipboard.writeText(text); setMsg(t.copiedShort); } catch { setMsg(t.copyLineFail); }
				}}
			>{t.copyLine}</button>
			<p role="status" className="mt-1 text-muted empty:hidden">{msg}</p>
		</div>
	);
}

export function Draft() {
	return <span data-review="draft" className="draft">{clientDict().common.draftTag}</span>;
}

export function Sev({ level }: { level: "critical" | "high" | "medium" | "low" }) {
	return <span className={`sev sev-${level}`}>{clientDict().common.severity[level]}</span>;
}

export function Card({ href, title, children }: { href?: string; title: ReactNode; children?: ReactNode }) {
	const body = <><span className="font-semibold text-ink">{title}</span>{children}</>;
	return href ? <a href={href} className="link-card">{body}</a> : <div className="box">{body}</div>;
}
