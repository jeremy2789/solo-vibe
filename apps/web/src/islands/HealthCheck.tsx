import { health, type HealthResult, type HealthSeverity } from "@vibe-to-prod/engine/health";
import { useRef, useState } from "react";
import { dict, type Locale } from "../i18n";
import { Sev } from "./ui";

interface Check { id: string; severity: HealthSeverity; title: string; href: string; lang?: "en" }
interface Concept { id: string; title: string; href: string; lang?: "en" }
interface Story { href: string; title: string; checks: string[]; lang?: "en" }
interface Props { locale: Locale; checks: Check[]; concepts: Concept[]; stories: Story[] }

/** The pasted report stays in React state and the textarea: never sent, stored, put in the URL or rendered as HTML. */
export default function HealthCheck({ locale, checks, concepts, stories }: Props) {
	const T = dict(locale);
	const t = T.health;
	const [text, setText] = useState("");
	const [res, setRes] = useState<HealthResult<Check, Concept> | null>(null);
	const [err, setErr] = useState("");
	const head = useRef<HTMLHeadingElement>(null);

	const run = () => {
		if (!text.trim()) {
			setRes(null);
			setErr(t.needText);
			return;
		}
		setErr("");
		setRes(health(text, { checks, concepts }, locale));
		setTimeout(() => head.current?.focus(), 0);
	};

	return (
		<div>
			<label htmlFor="report" className="mt-6 block text-xl font-semibold">{t.label}</label>
			<p id="report-help" className="mt-1 text-muted">{t.help}</p>
			<textarea
				id="report"
				value={text}
				onChange={(e) => setText(e.target.value)}
				aria-describedby="report-help report-privacy"
				rows={10}
				spellCheck={false}
				autoComplete="off"
				className="mt-2 w-full rounded border-2 border-line bg-card p-3 font-mono text-base"
			/>
			<p id="report-privacy" className="mt-2 text-muted">{t.privacy}</p>
			<button type="button" onClick={run} className="btn btn-primary mt-4 w-full sm:w-auto">{t.button}</button>
			<p role="status" className="mt-2 text-muted empty:hidden">{err}</p>
			{res && res.steps.length === 0 && (
				<section className="box mt-10" aria-labelledby="nomatch-h" data-no-match>
					<h2 id="nomatch-h" ref={head} tabIndex={-1} className="text-2xl outline-none">{t.noMatchTitle}</h2>
					<p className="mt-2">{t.noMatchBody}</p>
					<p className="mt-4 font-semibold">{t.noMatchHow}</p>
					<ul className="mt-2 list-disc pl-6">{t.noMatchAsks.map((x) => <li key={x}>{x}</li>)}</ul>
					{res.readNext.length > 0 && (
						<div className="mt-6">
							<h3 className="text-xl">{t.readTitle}</h3>
							<ul className="rows mt-3">
								{res.readNext.map((c) => <li key={c.id}><a href={c.href} lang={c.lang} className="link-card">{c.title}</a></li>)}
							</ul>
						</div>
					)}
				</section>
			)}
			{res && res.steps.length > 0 && (
				<section className="mt-10" aria-labelledby="score-h" data-health-result>
					<h2 id="score-h" ref={head} tabIndex={-1} className="text-2xl outline-none">{t.scoreTitle}</h2>
					<div className={`band band-${res.band} mt-3 flex items-center gap-5 p-5`}>
						<div className="relative size-28 shrink-0">
							<svg viewBox="0 0 100 100" className="size-28 -rotate-90" aria-hidden="true">
								<circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="10" />
								<circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="butt" strokeDasharray="276.46" strokeDashoffset={276.46 * (1 - res.score / 100)} className="ring-arc" />
							</svg>
							<span className="absolute inset-0 grid place-items-center font-serif text-4xl font-bold" data-score aria-hidden="true">{res.score}</span>
						</div>
						<div>
							<p className="font-serif text-2xl font-bold" data-band={res.band}>{res.label}</p>
							<p className="text-ink">{t.score(res.score)}</p>
						</div>
					</div>
					<p className="mt-3 text-muted">{t.guide}</p>
					<div className="mt-8">
						<h3 className="text-2xl">{t.stepsTitle}</h3>
						<ol className="rows mt-4">
							{res.steps.map((s) => (
								<li key={s.id} className="py-4" data-step={s.id}>
									<Sev level={s.severity} />
									<a href={s.href} lang={s.lang} className="mt-1 block font-serif text-xl font-bold">{s.title}</a>
									<span className="block text-muted">{s.line} {t.points(s.points)}</span>
									{stories.filter((x) => x.checks.includes(s.id)).map((x) => (
										<span key={x.href} className="mt-1 block">{t.stories} <a href={x.href} lang={x.lang}>{x.title}</a></span>
									))}
								</li>
							))}
						</ol>
					</div>
					{res.readNext.length > 0 && (
						<div className="mt-8">
							<h3 className="text-2xl">{t.readTitle}</h3>
							<ul className="rows mt-3">
								{res.readNext.map((c) => <li key={c.id}><a href={c.href} lang={c.lang} className="link-card">{c.title}</a></li>)}
							</ul>
						</div>
					)}
				</section>
			)}
		</div>
	);
}
