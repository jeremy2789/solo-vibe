import { isLogEntry, type LogEntry, maxEntries, parseLog, teamTotals, toCsv } from "@vibe-to-prod/engine/team-log";
import { useRef, useState } from "react";
import { dict, type Locale } from "../i18n";
import { decodeBundle, encodeBundle } from "../lib/teams";
import { INSTALL } from "../lib/start";
import { btn, CopyLine, Draft } from "./ui";

interface Domain { slug: string; title: string; summary: string; lang?: "en" }
interface Playbook { slug: string; title: string; domain: string; summary: string; review: string; prompt?: string; lang?: "en" }
interface Props { locale: Locale; domains: Domain[]; playbooks: Playbook[] }

const KEY = "vtp-team-log";
const id = (slug: string) => `playbook/${slug}`;
const today = () => {
	const d = new Date();
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const load = (): LogEntry[] => {
	try { return parseLog(window.localStorage.getItem(KEY)); } catch { return []; }
};
// Two open tabs share one log: each save overwrites the other (last save wins).
const save = (e: LogEntry[]) => {
	try { window.localStorage.setItem(KEY, JSON.stringify(e)); } catch { /* storage blocked: the log lasts until the page closes */ }
};

function Prompt({ text, locale }: { text: string; locale: Locale }) {
	const t = dict(locale);
	const [msg, setMsg] = useState("");
	// Fixed text that never reorders, so the position is a stable key.
	const paragraphs = text.split(/\n{2,}/).map((p, n) => ({ key: `p${n}`, p }));
	return (
		<div className="mt-3 rounded-xl border-2 border-accent bg-tint p-4">
			<h4 className="text-lg font-semibold">{t.common.tellAgent}</h4>
			<blockquote className="mt-2 grid gap-3 rounded-lg bg-card p-3">{paragraphs.map(({ key, p }) => <p key={key}>{p}</p>)}</blockquote>
			<button type="button" className={`${btn} mt-3 w-full bg-accent text-accent-ink hover:brightness-110 sm:w-auto`} onClick={async () => {
				try { await navigator.clipboard.writeText(text); setMsg(t.common.copied); } catch { setMsg(t.common.copyFail); }
			}}>{t.common.copyPrompt}</button>
			<p role="status" className="mt-2 text-muted empty:hidden">{msg}</p>
		</div>
	);
}

export default function Teams({ locale, domains, playbooks }: Props) {
	const t = dict(locale).teams;
	const slugs = playbooks.map((p) => p.slug);
	const [picked, setPicked] = useState<string[]>(() => decodeBundle(window.location.search, slugs));
	const [entries, setEntries] = useState<LogEntry[]>(load);
	const [pb, setPb] = useState("");
	const [date, setDate] = useState(today);
	const [minutes, setMinutes] = useState("");
	const [msg, setMsg] = useState("");
	const totals = teamTotals(entries, slugs.map(id));
	const titleOf = (pid: string) => playbooks.find((p) => id(p.slug) === pid);
	const chosen = playbooks.filter((p) => picked.includes(p.slug));
	const logPb = chosen.some((p) => p.slug === pb) ? pb : (chosen[0]?.slug ?? "");

	const toggle = (s: string) => {
		const next = decodeBundle(`?p=${(picked.includes(s) ? picked.filter((x) => x !== s) : [...picked, s]).join(",")}`, slugs);
		setPicked(next);
		window.history.replaceState(null, "", `${window.location.pathname}${encodeBundle(next)}`);
	};
	const add = () => {
		if (!logPb) return setMsg(t.needPlaybook);
		if (entries.length >= maxEntries) return setMsg(t.full);
		const e = { playbook: id(logPb), date, minutes: Number(minutes) };
		if (!minutes.trim() || !isLogEntry(e)) return setMsg(t.badEntry);
		const all = [...entries, e];
		setEntries(all);
		save(all);
		setMinutes("");
		setMsg(t.added);
	};
	const exportCsv = () => {
		const url = URL.createObjectURL(new Blob([toCsv(entries)], { type: "text/csv" }));
		const a = document.createElement("a");
		a.href = url;
		a.download = "vibe-to-prod-time-saved.csv";
		a.click();
		URL.revokeObjectURL(url);
		setMsg(t.exported);
	};
	const [confirming, setConfirming] = useState(false);
	const askRef = useRef<HTMLButtonElement>(null);
	const clearBtn = useRef<HTMLButtonElement>(null);
	const logHead = useRef<HTMLHeadingElement>(null);
	const ask = () => {
		setConfirming(true);
		setTimeout(() => askRef.current?.focus(), 0);
	};
	const cancel = () => {
		setConfirming(false);
		setTimeout(() => clearBtn.current?.focus(), 0);
	};
	const onEscape = (e: { key: string }) => { if (e.key === "Escape") cancel(); };

	const clear = () => {
		setConfirming(false);
		setTimeout(() => logHead.current?.focus(), 0);
		try { window.localStorage.removeItem(KEY); } catch { /* nothing stored */ }
		setEntries([]);
		setMsg(t.cleared);
	};
	const field = "mt-1 block min-h-12 w-full rounded-lg border-2 border-line bg-card px-3 text-base";

	return (
		<div>
			<h2 className="mt-8 text-2xl">{t.pick}</h2>
			{domains.map((d) => {
				const items = playbooks.filter((p) => p.domain === d.slug);
				return items.length === 0 ? null : (
					<fieldset key={d.slug} className="mt-5">
						<legend className="text-xl font-semibold" lang={d.lang}>{d.title}</legend>
						<ul className="mt-2 grid gap-2">
							{items.map((p) => (
								<li key={p.slug}>
									<label className="flex min-h-12 cursor-pointer items-start gap-3 rounded-xl border-2 border-line bg-card p-3 has-[:checked]:border-accent has-[:checked]:bg-tint" lang={p.lang}>
										<input type="checkbox" checked={picked.includes(p.slug)} onChange={() => toggle(p.slug)} className="mt-1 size-6 shrink-0 accent-[#0b5d56]" />
										<span><span className="font-semibold text-ink">{p.title}</span><span className="block text-muted">{p.summary}</span></span>
									</label>
								</li>
							))}
						</ul>
					</fieldset>
				);
			})}

			<section className="mt-10" aria-labelledby="bundle-h" data-bundle>
				<h2 id="bundle-h" className="text-2xl">{t.bundle}</h2>
				<p className="mt-1 text-muted" role="status">{chosen.length ? t.count(chosen.length) : t.none}</p>
				{chosen.length > 0 && <p className="mt-3 text-muted">{t.install}</p>}
				{chosen.length > 0 && <div className="mt-2"><CopyLine text={INSTALL} /></div>}
				<ul className="mt-4 grid gap-5">
					{chosen.map((p) => (
						<li key={p.slug} className="rounded-xl border-2 border-line bg-card p-4" data-bundle-item={p.slug}>
							<h3 className="text-xl" lang={p.lang}>{p.title}</h3>
							{p.review === "draft" && <Draft />}
							<p className="mt-2">{t.skill} <code>{p.slug}</code></p>
							{p.prompt && <Prompt text={p.prompt} locale={locale} />}
						</li>
					))}
				</ul>
			</section>

			<section className="mt-12" aria-labelledby="log-h">
				<h2 id="log-h" ref={logHead} tabIndex={-1} className="text-2xl outline-none">{t.logTitle}</h2>
				<p className="mt-1 text-muted">{t.logLead}</p>
				<div className="mt-4 grid gap-4 sm:grid-cols-3">
					<label className="block font-semibold">{t.fPlaybook}
						<select className={field} value={logPb} onChange={(e) => setPb(e.target.value)}>
							{chosen.map((p) => <option key={p.slug} value={p.slug}>{p.title}</option>)}
						</select>
					</label>
					<label className="block font-semibold">{t.fDate}
						<input type="date" className={field} value={date} onChange={(e) => setDate(e.target.value)} />
					</label>
					<label className="block font-semibold">{t.fMinutes}
						<input type="number" inputMode="numeric" min={1} max={1440} step={1} className={field} value={minutes} onChange={(e) => setMinutes(e.target.value)} />
					</label>
				</div>
				<button type="button" onClick={add} className={`${btn} mt-4 w-full bg-accent text-accent-ink hover:brightness-110 sm:w-auto`}>{t.add}</button>
				<p role="status" className="mt-2 text-muted empty:hidden" data-log-status>{msg}</p>

				{totals.total === 0 ? <p className="mt-6 text-muted">{t.empty}</p> : (
					<div className="mt-6" data-log-totals>
						<p className="text-xl font-semibold" data-total>{dict(locale).minutes.min(totals.total)}</p>
						<h3 className="mt-4 text-xl">{t.byPlaybook}</h3>
						<ul className="mt-2 grid gap-1">
							{totals.byPlaybook.map((r) => <li key={r.id} data-by-playbook={r.id}>{titleOf(r.id)?.title ?? r.id}: {t.runs(r.runs, r.minutes)}</li>)}
						</ul>
						<h3 className="mt-4 text-xl">{t.byMonth}</h3>
						<ul className="mt-2 grid gap-1">
							{totals.byMonth.map((r) => <li key={r.month} data-by-month={r.month}>{r.month}: {dict(locale).minutes.min(r.minutes)}</li>)}
						</ul>
					</div>
				)}
				<div className="mt-6 flex flex-wrap gap-3">
					<button type="button" onClick={exportCsv} disabled={entries.length === 0} className={`${btn} border-2 border-line bg-card text-ink hover:border-accent disabled:opacity-60`}>{t.export}</button>
					<button type="button" ref={clearBtn} onClick={ask} disabled={entries.length === 0 || confirming} className={`${btn} border-2 border-line bg-card text-ink hover:border-accent disabled:opacity-60`}>{t.clear}</button>
				</div>
				{confirming && (
					<div data-clear-confirm className="mt-4 rounded-xl border-2 border-accent bg-tint p-4">
						<p role="status">{t.clearAsk}</p>
						<div className="mt-3 flex flex-wrap gap-3">
							<button type="button" onClick={clear} onKeyDown={onEscape} className={`${btn} bg-accent text-accent-ink hover:brightness-110`}>{t.clearYes}</button>
							<button type="button" ref={askRef} onClick={cancel} onKeyDown={onEscape} data-clear-cancel className={`${btn} border-2 border-line bg-card text-ink hover:border-accent`}>{t.clearNo}</button>
						</div>
					</div>
				)}
			</section>
		</div>
	);
}
