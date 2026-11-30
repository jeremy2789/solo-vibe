import { type ReactNode, useEffect, useRef, useState } from "react";
import { clientDict } from "../i18n";

const box = "block min-h-12 w-full rounded-xl border-2 p-4 text-left";
export const btn = "min-h-12 rounded-lg px-5 font-semibold";

/** One tap answer. Chosen answers are marked by border, tint AND a check mark, never colour alone. */
export function Choice({ on, onPick, children, note }: { on: boolean; onPick: () => void; children: ReactNode; note?: string }) {
	return (
		<button type="button" aria-pressed={on} onClick={onPick} className={`${box} ${on ? "border-accent bg-tint" : "border-line bg-card hover:border-accent"}`}>
			<span className="font-semibold text-ink">{on ? "✓ " : ""}{children}</span>
			{note && <span className="block text-muted">{note}</span>}
		</button>
	);
}

export function Primary({ children, onClick, href }: { children: ReactNode; onClick?: () => void; href?: string }) {
	const c = `${btn} inline-flex items-center justify-center bg-accent text-accent-ink no-underline hover:brightness-110`;
	return href ? <a href={href} className={c}>{children}</a> : <button type="button" onClick={onClick} className={c}>{children}</button>;
}
export function Ghost({ children, onClick }: { children: ReactNode; onClick: () => void }) {
	return <button type="button" onClick={onClick} className={`${btn} border-2 border-line bg-card text-ink hover:border-accent`}>{children}</button>;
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
	return <h2 ref={ref} tabIndex={-1} className="text-3xl outline-none">{children}</h2>;
}

export function Progress({ at, of }: { at: number; of: number }) {
	return (
		<div className="mt-6">
			<p className="text-muted">{clientDict().quiz.step(at, of)}</p>
			<div className="mt-2 h-2 rounded-full bg-line" aria-hidden="true"><div className="h-2 rounded-full bg-accent" style={{ width: `${(at / of) * 100}%` }} /></div>
		</div>
	);
}

export function CopyLine({ text }: { text: string }) {
	const t = clientDict().common;
	const [msg, setMsg] = useState("");
	return (
		<div>
			<code className="block overflow-x-auto rounded-lg bg-card p-3 text-base">{text}</code>
			<button
				type="button"
				className={`${btn} mt-3 border-2 border-line bg-card hover:border-accent`}
				onClick={async () => {
					try { await navigator.clipboard.writeText(text); setMsg(t.copiedShort); } catch { setMsg(t.copyLineFail); }
				}}
			>{t.copyLine}</button>
			<p role="status" className="mt-1 text-muted empty:hidden">{msg}</p>
		</div>
	);
}

export function Draft() {
	return <p data-review="draft" className="mt-2 block w-fit rounded-full border border-line bg-tint px-2 py-0.5 text-sm text-ink">{clientDict().common.draftTag}</p>;
}

export function Card({ href, title, children }: { href?: string; title: ReactNode; children?: ReactNode }) {
	const c = "block rounded-xl border-2 border-line bg-card p-4 no-underline";
	const body = <><span className="font-semibold text-ink">{title}</span>{children}</>;
	return href ? <a href={href} className={`${c} min-h-12 hover:border-accent`}>{body}</a> : <div className={c}>{body}</div>;
}
