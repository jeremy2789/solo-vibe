import { pick } from "@vibe-to-prod/engine/picker";
import type { PickerData } from "@vibe-to-prod/engine/picker";
import type { PickerAnswers } from "@vibe-to-prod/schema";
import { useState } from "react";
import { type BuilderProfile, builderQuestions, COST_NOTE, costRange, decodeBuilder, encodeBuilder, examples, INSTALL, type Where, wheres } from "../lib/start";
import { Card, Choice, CopyLine, Draft, Ghost, Primary, Progress, StepHeading } from "./ui";

interface Arch { id: string; slug: string; title: string; summary: string; review: string; cost: { min_usd: number; max_usd: number } }
interface Stage { entry_for?: Where[]; slug: string; title: string; order: number; question: string; steps: { slug: string; title: string }[] }
interface Props { pickerData: PickerData; archetypes: Arch[]; stages: Stage[] }

const TOTAL = builderQuestions.length + 2; // idea, where, then the questions

export default function BuilderStart({ pickerData, archetypes, stages }: Props) {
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
		const r = pick(answers, pickerData);
		const find = (id: string) => archetypes.find((a) => a.id === id);
		const best = r.best && find(r.best.id);
		const runner = r.runnerUp && find(r.runnerUp.id);
		const first = stages.find((s) => s.entry_for?.includes(where ?? "idea")) ?? stages[0];
		const entry = first?.order ?? 1;
		const mine = stages.filter((s) => s.order >= entry);
		const steps = (mine[0]?.steps ?? []).slice(0, 3);
		return (
			<div>
				<StepHeading step="result">Your path</StepHeading>
				{idea && <p className="mt-3 text-muted">Your idea: {idea}</p>}
				<p className="mt-3 text-muted">This page stays in your browser. Copy the web address to share your answers. Your idea text is not in it.</p>

				<section className="mt-8" aria-labelledby="shape-h">
					<h3 id="shape-h" className="text-2xl">The shape that fits</h3>
					{best && r.best ? (
						<div className="mt-3">
							<Card href={`/archetypes/${best.slug}`} title={best.title}>
								{best.review === "draft" && <Draft />}
								<span className="block text-muted">{best.summary}</span>
								<span data-cost className="mt-1 block text-muted">About {costRange(best.cost)} ({COST_NOTE}).</span>
							</Card>
							<ul className="mt-3 list-disc pl-6">{r.best.reasons.map((x) => <li key={x}>{x}</li>)}</ul>
							{runner && (
								<p className="mt-4 text-muted">Runner-up: <a href={`/archetypes/${runner.slug}`}>{runner.title}</a>{runner.review === "draft" && <> <Draft /></>} <span data-cost>(about {costRange(runner.cost)}, {COST_NOTE}).</span></p>
							)}
						</div>
					) : (
						<p className="mt-3">We cannot suggest a shape yet. Your answers did not point to one. Answer a few more questions and we will try again.</p>
					)}
					{r.constraints.length > 0 && (
						<div className="mt-6">
							<h3 className="text-xl">Things to add</h3>
							<ul className="mt-2 list-disc pl-6">{r.constraints.map((c) => <li key={c.id} className="mt-2">{c.reasons[0]}</li>)}</ul>
						</div>
					)}
				</section>

				<section className="mt-10" aria-labelledby="steps-h">
					<h3 id="steps-h" className="text-2xl">Your first 3 steps</h3>
					<p className="mt-2 text-muted">You start at stage {entry}: {mine[0]?.title}. {mine[0]?.question}</p>
					<ol className="mt-3 grid gap-3">
						{steps.map((s, i) => <li key={s.slug}><Card href={`/concepts/${s.slug}`} title={`${i + 1}. ${s.title}`} /></li>)}
					</ol>
				</section>

				<section className="mt-10" aria-labelledby="stages-h">
					<h3 id="stages-h" className="text-2xl">Your stages</h3>
					<ol className="mt-3 grid gap-3">
						{mine.map((s) => <li key={s.slug}><Card href={`/stages/${s.slug}`} title={`${s.order}. ${s.title}`}><span className="block text-muted">{s.question}</span></Card></li>)}
					</ol>
				</section>

				<section className="mt-10" aria-labelledby="plugin-h">
					<h3 id="plugin-h" className="text-2xl">Want your AI tool to help?</h3>
					<p className="mt-2 text-muted">Type this line in Claude Code. Then ask it to plan your next step.</p>
					<div className="mt-3"><CopyLine text={INSTALL} /></div>
				</section>

				<div className="mt-8 flex flex-wrap gap-3">
					<Ghost onClick={() => { setDone(false); setStep(0); }}>Change my answers</Ghost>
				</div>
			</div>
		);
	}

	const qi = step - 2;
	const q = builderQuestions[qi];
	const setA = (id: string, v: string) => setAnswers({ ...answers, [id]: v } as PickerAnswers);
	const clearA = (id: string) => { const c = { ...answers } as Record<string, unknown>; delete c[id]; setAnswers(c as PickerAnswers); };

	return (
		<div>
			<Progress at={step + 1} of={TOTAL} />
			{step === 0 && (
				<div className="mt-4">
					<StepHeading step={step}>What do you want to build?</StepHeading>
					<label htmlFor="idea" className="mt-3 block text-muted">A few words is enough. This stays on your device and is not sent anywhere.</label>
					<input id="idea" value={idea} onChange={(e) => setIdea(e.target.value)} maxLength={140} className="mt-2 min-h-12 w-full rounded-lg border-2 border-line bg-card px-3" />
					<p className="mt-4 text-muted">Or tap an example:</p>
					<ul className="mt-2 flex flex-wrap gap-2">
						{examples.map((e) => (
							<li key={e}><button type="button" onClick={() => setIdea(e)} className="min-h-12 rounded-full border-2 border-line bg-card px-4 hover:border-accent">{e}</button></li>
						))}
					</ul>
				</div>
			)}
			{step === 1 && (
				<div className="mt-4">
					<StepHeading step={step}>Where are you now?</StepHeading>
					<div className="mt-4 grid gap-3">
						{wheres.map((w) => <Choice key={w.id} on={where === w.id} note={w.note} onPick={() => setWhere(w.id)}>{w.label}</Choice>)}
					</div>
				</div>
			)}
			{q && (
				<div className="mt-4">
					<StepHeading step={step}>{q.ask}</StepHeading>
					<p className="mt-2 text-muted">Not sure? Skip it. You can still get a result.</p>
					<div className="mt-4 grid gap-3">
						{Object.entries(q.options).map(([id, label]) => (
							<Choice key={id} on={(answers as Record<string, unknown>)[q.id] === id} onPick={() => setA(q.id, id)}>{label}</Choice>
						))}
					</div>
				</div>
			)}
			<div className="mt-8 flex flex-wrap gap-3">
				{step > 0 && <Ghost onClick={back}>Back</Ghost>}
				{q && <Ghost onClick={() => { clearA(q.id); if (step + 1 >= TOTAL) { const c = { ...answers } as Record<string, unknown>; delete c[q.id]; finish(c as PickerAnswers); } else next(); }}>Skip</Ghost>}
				<Primary onClick={next}>{step + 1 >= TOTAL ? "Show my path" : "Next"}</Primary>
				{step >= 1 && step + 1 < TOTAL && <Ghost onClick={() => finish()}>Show my path now</Ghost>}
			</div>
		</div>
	);
}
