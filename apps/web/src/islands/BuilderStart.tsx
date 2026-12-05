import { pick } from "@vibe-to-prod/engine/picker";
import type { PickerData } from "@vibe-to-prod/engine/picker";
import type { PickerAnswers } from "@vibe-to-prod/schema";
import { useEffect, useState } from "react";
import { dict, l, type Locale } from "../i18n";
import { type BuilderProfile, builderQuestions, coreQuestionIds, costRange, decodeBuilder, encodeBuilder, INSTALL, refineQuestionIds, type Where, wheres } from "../lib/start";
import { Card, Choice, CopyLine, Draft, Ghost, Primary, Progress, Quiet, StepHeading } from "./ui";

interface Arch { id: string; slug: string; title: string; summary: string; review: string; cost: { min_usd: number; max_usd: number } }
interface Stage { entry_for?: Where[]; slug: string; title: string; order: number; question: string; steps: { slug: string; title: string }[] }
interface Props { locale: Locale; pickerData: PickerData; archetypes: Arch[]; stages: Stage[] }

const TOTAL = coreQuestionIds.length + 1; // where, then the 7 core questions. Audience and region are on the result page.

export default function BuilderStart({ locale, pickerData, archetypes, stages }: Props) {
	const T = dict(locale);
	const t = T.builder;
	const qs = builderQuestions(T, coreQuestionIds);
	const refine = builderQuestions(T, refineQuestionIds);
	const [init] = useState<BuilderProfile>(() => (typeof window === "undefined" ? { answers: {} } : decodeBuilder(window.location.search)));
	const [where, setWhere] = useState<Where | undefined>(init.where);
	const [answers, setAnswers] = useState<PickerAnswers>(init.answers);
	// Idea text lives only in memory: it is never put in the URL or in storage.
	const [idea, setIdea] = useState("");
	const [step, setStep] = useState(0);
	const [done, setDone] = useState(() => init.where !== undefined || Object.keys(init.answers).length > 0);
	const [refineMsg, setRefineMsg] = useState("");
	// The page's lead line belongs to the questions, not to the result.
	useEffect(() => { document.getElementById("quiz-lead")?.toggleAttribute("hidden", done); }, [done]);

	const finish = (a: PickerAnswers = answers, w = where) => {
		setAnswers(a);
		window.history.replaceState(null, "", `?${encodeBuilder({ where: w, answers: a })}`);
		setStep(0);
		setDone(true);
	};
	/** Refine answers re-run the picker in place and keep the web address up to date. Tap again to clear. */
	const refineAnswer = (id: string, v: string) => {
		const c = { ...answers } as Record<string, unknown>;
		if (c[id] === v) delete c[id]; else c[id] = v;
		setAnswers(c as PickerAnswers);
		window.history.replaceState(null, "", `?${encodeBuilder({ where, answers: c as PickerAnswers })}`);
		// Clear, then set again: a screen reader announces every change, not only the first.
		setRefineMsg("");
		setTimeout(() => setRefineMsg(t.refineDone), 50);
	};
	const next = () => (step + 1 >= TOTAL ? finish() : setStep(step + 1));
	const back = () => setStep(Math.max(0, step - 1));

	if (done) {
		const r = pick(answers, pickerData, locale);
		const find = (id: string) => archetypes.find((a) => a.id === id);
		const best = r.best && find(r.best.id);
		const runner = r.runnerUp && find(r.runnerUp.id);
		const first = stages.find((s) => s.entry_for?.includes(where ?? "idea")) ?? stages[0];
		const entry = first?.order ?? 1;
		const mine = stages.filter((s) => s.order >= entry);
		const steps = (mine[0]?.steps ?? []).slice(0, 3);
		return (
			<div className="mt-8">
				<StepHeading step="result">{T.quiz.yourPath}</StepHeading>
				{idea && <p className="mt-3 text-muted">{t.idea} {idea}</p>}
				<p className="mt-3 text-muted">{t.stays}</p>

				<section className="mt-8" aria-labelledby="shape-h">
					<h3 id="shape-h" className="text-2xl">{t.shape}</h3>
					{best && r.best ? (
						<div className="mt-3">
							<a href={l(locale, `/archetypes/${best.slug}`)} className="feature">
								<span className="t">{best.title}{best.review === "draft" && <Draft />}</span>
								<span className="mt-1 block text-muted">{best.summary}</span>
								<span data-cost className="mt-1 block text-muted">{T.cost.about} {costRange(best.cost, T)} ({T.cost.note}).</span>
							</a>
							<ul className="mt-4 list-disc pl-6">{r.best.reasons.map((x) => <li key={x}>{x}</li>)}</ul>
							{runner && (
								<p className="mt-4 text-muted">{t.runnerUp} <a href={l(locale, `/archetypes/${runner.slug}`)}>{runner.title}</a>{runner.review === "draft" && <> <Draft /></>} <span data-cost>({T.cost.about.toLowerCase()} {costRange(runner.cost, T)}, {T.cost.note}).</span></p>
							)}
						</div>
					) : (
						<div className="box mt-3">
							<p>{t.noShape}</p>
							<div className="mt-3"><Primary onClick={() => { setDone(false); setStep(0); }}>{t.answerMore}</Primary></div>
						</div>
					)}
					{r.constraints.length > 0 && (
						<div className="mt-6">
							<h3 className="text-xl">{t.toAdd}</h3>
							<ul className="mt-2 list-disc pl-6">{r.constraints.map((c) => <li key={c.id} className="mt-2">{c.reasons[0]}</li>)}</ul>
						</div>
					)}
				</section>

				<section className="mt-10 box" aria-labelledby="refine-h" data-refine>
					<h3 id="refine-h" className="text-2xl">{t.refineTitle}</h3>
					<p className="mt-1 text-muted">{t.refineHelp}</p>
					{refine.map((q) => (
						<fieldset key={q.id} className="mt-5">
							<legend className="font-semibold">{q.ask}</legend>
							<div className="mt-2 grid gap-2 sm:grid-cols-2">
								{Object.entries(q.options).map(([id, label]) => (
									<Choice key={id} on={(answers as Record<string, unknown>)[q.id] === id} onPick={() => refineAnswer(q.id, id)}>{label}</Choice>
								))}
							</div>
						</fieldset>
					))}
					<div className="mt-5">
						<label htmlFor="idea" className="block font-semibold">{t.ask1}</label>
						<p className="text-muted">{t.ask1Help}</p>
						<input id="idea" value={idea} onChange={(e) => setIdea(e.target.value)} maxLength={140} className="mt-2 min-h-12 w-full rounded border-2 border-line bg-card px-3" />
					</div>
					<p role="status" className={refineMsg ? "mt-3 text-muted" : "sr-only"}>{refineMsg}</p>
				</section>

				<section className="mt-10" aria-labelledby="steps-h">
					<h3 id="steps-h" className="text-2xl">{t.first3}</h3>
					<p className="mt-2 text-muted">{t.startAt(entry, mine[0]?.title ?? "", mine[0]?.question ?? "")}</p>
					<ol className="rows mt-3">
						{steps.map((s, i) => <li key={s.slug}><Card href={l(locale, `/concepts/${s.slug}`)} title={`${i + 1}. ${s.title}`} /></li>)}
					</ol>
				</section>

				<section className="mt-10" aria-labelledby="stages-h">
					<h3 id="stages-h" className="text-2xl">{t.stages}</h3>
					<ol className="rows mt-3">
						{mine.map((s) => <li key={s.slug}><Card href={l(locale, `/stages/${s.slug}`)} title={`${s.order}. ${s.title}`}><span className="block text-muted">{s.question}</span></Card></li>)}
					</ol>
				</section>

				<section className="mt-10" aria-labelledby="plugin-h">
					<h3 id="plugin-h" className="text-2xl">{T.quiz.wantHelp}</h3>
					<p className="mt-2 text-muted">{T.quiz.installHelp}</p>
					<div className="mt-3"><CopyLine text={INSTALL} /></div>
				</section>

				<div className="mt-8 flex flex-wrap gap-3">
					<Ghost onClick={() => { setDone(false); setStep(0); }}>{T.quiz.changeAnswers}</Ghost>
				</div>
			</div>
		);
	}

	const q = qs[step - 1];
	const setA = (id: string, v: string) => setAnswers({ ...answers, [id]: v } as PickerAnswers);
	const clearA = (id: string) => { const c = { ...answers } as Record<string, unknown>; delete c[id]; setAnswers(c as PickerAnswers); };

	return (
		<div>
			<Progress at={step + 1} of={TOTAL} extra={step >= 1 && step + 1 < TOTAL ? <Quiet onClick={() => finish()}>{t.showNow}</Quiet> : undefined} />
			{step === 0 && (
				<div className="mt-4">
					<StepHeading step={step}>{t.ask2}</StepHeading>
					<div className="mt-4 grid gap-3">
						{wheres(T).map((w) => <Choice key={w.id} on={where === w.id} note={w.note} onPick={() => setWhere(w.id)}>{w.label}</Choice>)}
					</div>
				</div>
			)}
			{q && (
				<div className="mt-4">
					<StepHeading step={step}>{q.ask}</StepHeading>
					<p className="mt-2 text-muted">{t.skipHelp}</p>
					<div className="mt-4 grid gap-3">
						{Object.entries(q.options).map(([id, label]) => (
							<Choice key={id} on={(answers as Record<string, unknown>)[q.id] === id} onPick={() => setA(q.id, id)}>{label}</Choice>
						))}
					</div>
				</div>
			)}
			<div className="mt-8 flex flex-wrap gap-3">
				{step > 0 && <Ghost onClick={back}>{T.quiz.back}</Ghost>}
				{q && <Ghost onClick={() => { clearA(q.id); if (step + 1 >= TOTAL) { const c = { ...answers } as Record<string, unknown>; delete c[q.id]; finish(c as PickerAnswers); } else next(); }}>{T.quiz.skip}</Ghost>}
				<Primary onClick={next}>{step + 1 >= TOTAL ? t.show : T.quiz.next}</Primary>
			</div>
		</div>
	);
}
