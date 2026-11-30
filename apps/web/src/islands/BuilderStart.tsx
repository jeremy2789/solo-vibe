import { pick } from "@vibe-to-prod/engine/picker";
import type { PickerData } from "@vibe-to-prod/engine/picker";
import type { PickerAnswers } from "@vibe-to-prod/schema";
import { useState } from "react";
import { dict, l, type Locale } from "../i18n";
import { type BuilderProfile, builderQuestionIds, builderQuestions, costRange, decodeBuilder, encodeBuilder, INSTALL, type Where, wheres } from "../lib/start";
import { Card, Choice, CopyLine, Draft, Ghost, Primary, Progress, StepHeading } from "./ui";

interface Arch { id: string; slug: string; title: string; summary: string; review: string; cost: { min_usd: number; max_usd: number } }
interface Stage { entry_for?: Where[]; slug: string; title: string; order: number; question: string; steps: { slug: string; title: string }[] }
interface Props { locale: Locale; pickerData: PickerData; archetypes: Arch[]; stages: Stage[] }

const TOTAL = builderQuestionIds.length + 2; // idea, where, then the questions

export default function BuilderStart({ locale, pickerData, archetypes, stages }: Props) {
	const T = dict(locale);
	const t = T.builder;
	const qs = builderQuestions(T);
	const [init] = useState<BuilderProfile>(() => (typeof window === "undefined" ? { answers: {} } : decodeBuilder(window.location.search)));
	const [where, setWhere] = useState<Where | undefined>(init.where);
	const [answers, setAnswers] = useState<PickerAnswers>(init.answers);
	// Idea text lives only in memory: it is never put in the URL or in storage.
	const [idea, setIdea] = useState("");
	const [step, setStep] = useState(0);
	const [done, setDone] = useState(() => init.where !== undefined || Object.keys(init.answers).length > 0);

	const finish = (a: PickerAnswers = answers, w = where) => {
		setAnswers(a);
		window.history.replaceState(null, "", `?${encodeBuilder({ where: w, answers: a })}`);
		setStep(0);
		setDone(true);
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
			<div>
				<StepHeading step="result">{T.quiz.yourPath}</StepHeading>
				{idea && <p className="mt-3 text-muted">{t.idea} {idea}</p>}
				<p className="mt-3 text-muted">{t.stays}</p>

				<section className="mt-8" aria-labelledby="shape-h">
					<h3 id="shape-h" className="text-2xl">{t.shape}</h3>
					{best && r.best ? (
						<div className="mt-3">
							<Card href={l(locale, `/archetypes/${best.slug}`)} title={best.title}>
								{best.review === "draft" && <Draft />}
								<span className="block text-muted">{best.summary}</span>
								<span data-cost className="mt-1 block text-muted">{T.cost.about} {costRange(best.cost, T)} ({T.cost.note}).</span>
							</Card>
							<ul className="mt-3 list-disc pl-6">{r.best.reasons.map((x) => <li key={x}>{x}</li>)}</ul>
							{runner && (
								<p className="mt-4 text-muted">{t.runnerUp} <a href={l(locale, `/archetypes/${runner.slug}`)}>{runner.title}</a>{runner.review === "draft" && <> <Draft /></>} <span data-cost>({T.cost.about.toLowerCase()} {costRange(runner.cost, T)}, {T.cost.note}).</span></p>
							)}
						</div>
					) : (
						<p className="mt-3">{t.noShape}</p>
					)}
					{r.constraints.length > 0 && (
						<div className="mt-6">
							<h3 className="text-xl">{t.toAdd}</h3>
							<ul className="mt-2 list-disc pl-6">{r.constraints.map((c) => <li key={c.id} className="mt-2">{c.reasons[0]}</li>)}</ul>
						</div>
					)}
				</section>

				<section className="mt-10" aria-labelledby="steps-h">
					<h3 id="steps-h" className="text-2xl">{t.first3}</h3>
					<p className="mt-2 text-muted">{t.startAt(entry, mine[0]?.title ?? "", mine[0]?.question ?? "")}</p>
					<ol className="mt-3 grid gap-3">
						{steps.map((s, i) => <li key={s.slug}><Card href={l(locale, `/concepts/${s.slug}`)} title={`${i + 1}. ${s.title}`} /></li>)}
					</ol>
				</section>

				<section className="mt-10" aria-labelledby="stages-h">
					<h3 id="stages-h" className="text-2xl">{t.stages}</h3>
					<ol className="mt-3 grid gap-3">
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

	const qi = step - 2;
	const q = qs[qi];
	const setA = (id: string, v: string) => setAnswers({ ...answers, [id]: v } as PickerAnswers);
	const clearA = (id: string) => { const c = { ...answers } as Record<string, unknown>; delete c[id]; setAnswers(c as PickerAnswers); };

	return (
		<div>
			<Progress at={step + 1} of={TOTAL} />
			{step === 0 && (
				<div className="mt-4">
					<StepHeading step={step}>{t.ask1}</StepHeading>
					<label htmlFor="idea" className="mt-3 block text-muted">{t.ask1Help}</label>
					<input id="idea" value={idea} onChange={(e) => setIdea(e.target.value)} maxLength={140} className="mt-2 min-h-12 w-full rounded-lg border-2 border-line bg-card px-3" />
					<p className="mt-4 text-muted">{t.examplesIntro}</p>
					<ul className="mt-2 flex flex-wrap gap-2">
						{t.examples.map((e) => (
							<li key={e}><button type="button" onClick={() => setIdea(e)} className="min-h-12 rounded-full border-2 border-line bg-card px-4 hover:border-accent">{e}</button></li>
						))}
					</ul>
				</div>
			)}
			{step === 1 && (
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
				{step >= 1 && step + 1 < TOTAL && <Ghost onClick={() => finish()}>{t.showNow}</Ghost>}
			</div>
		</div>
	);
}
