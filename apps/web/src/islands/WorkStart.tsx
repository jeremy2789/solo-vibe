import { rankTasks, taskFit } from "@vibe-to-prod/engine/task-fit";
import { dataTools, harmLevels, taskFrequencies } from "@vibe-to-prod/schema";
import { useState } from "react";
import { decodeWork, encodeWork, type Frequency, frequencyLabel, harmLabel, INSTALL, minutesLabel, quadrantHeading, type Tool, toolLabel, type WorkTask } from "../lib/start";
import { Card, Choice, CopyLine, Draft, Ghost, Primary, Progress, StepHeading } from "./ui";

interface Domain { slug: string; title: string; summary: string; roles: string[]; tasks: { task: string; frequency: Frequency; minutes: number; playbook?: string }[] }
interface Level { id: string; order: number; title: string; what_it_is: string }
interface Playbook { slug: string; title: string; domain: string; ladder_level: number; summary: string; review: string }
interface Props { domains: Domain[]; levels: Level[]; playbooks: Playbook[] }

const slugOf = (id?: string) => id?.slice(id.indexOf("/") + 1);
const minuteChoices = (start: number) => [...new Set([15, 30, 60, 120, 240, start])].sort((a, b) => a - b);

export default function WorkStart({ domains, levels, playbooks }: Props) {
	const [init] = useState(() => {
		if (typeof window === "undefined") return { domain: undefined, tasks: [] as WorkTask[] };
		const d = new URLSearchParams(window.location.search).get("d");
		const dom = domains.find((x) => x.slug === d);
		return { domain: dom?.slug, tasks: dom ? decodeWork(window.location.search, dom.tasks.length).tasks : [] };
	});
	const [domain, setDomain] = useState<string | undefined>(init.domain);
	const [tasks, setTasks] = useState<WorkTask[]>(init.tasks);
	const [step, setStep] = useState(0);
	const [done, setDone] = useState(init.tasks.length > 0);
	const dom = domains.find((d) => d.slug === domain);
	const total = 2 + tasks.length;

	const finish = () => {
		window.history.replaceState(null, "", `?${encodeWork({ domain, tasks })}`);
		setStep(0);
		setDone(true);
	};
	const next = () => (step + 1 >= total ? finish() : setStep(step + 1));
	const upd = (i: number, patch: Partial<WorkTask>) => setTasks(tasks.map((t) => (t.i === i ? { ...t, ...patch } : t)));
	const toggle = (i: number) => {
		if (!dom) return;
		setTasks(tasks.some((t) => t.i === i) ? tasks.filter((t) => t.i !== i) : [...tasks, { i, frequency: dom.tasks[i].frequency, minutes: dom.tasks[i].minutes, harm: "medium" as const, tools: [] }].sort((a, b) => a.i - b.i));
	};

	if (done && dom) {
		const top = rankTasks(tasks.map((t) => ({ t, name: dom.tasks[t.i].task, book: playbooks.find((p) => p.slug === slugOf(dom.tasks[t.i].playbook)), ...taskFit({ task: dom.tasks[t.i].task, frequency: t.frequency, minutes: t.minutes, harm: t.harm, data_tools: t.tools }) })), 3);
		return (
			<div>
				<StepHeading step="result">Tasks to hand over</StepHeading>
				<p className="mt-3 text-muted">{dom.title}. {tasks.length > 3 ? `You ticked ${tasks.length} tasks. Here are the best 3 to start with.` : "Best first."} AI drafts. You decide. Your answers are in the web address, so you can share it. They stay in your browser.</p>
				<ol className="mt-6 grid gap-4">
					{top.map((r) => {
						const { name } = r;
						const lv = levels.find((l) => l.id === r.levelId);
						return (
							<li key={name} className="rounded-xl border-2 border-line bg-card p-4" data-task-fit={r.quadrant}>
								<h3 className="text-xl">{name}</h3>
								<p className="mt-1 inline-block rounded-full bg-tint px-3 py-0.5 text-base font-semibold">{quadrantHeading[r.quadrant].title}</p>
								<p className="mt-3">{r.reason}</p>
								{lv && (
									<p className="mt-2" data-level-title>
										<strong>AI level: <a href={`/ai-ladder#${lv.id.slice(lv.id.indexOf("/") + 1)}`}>{lv.title}</a> (step {lv.order} of 6).</strong> {lv.what_it_is}
									</p>
								)}
								<p className="mt-2 text-muted">{r.why}</p>
							</li>
						);
					})}
				</ol>
				<section className="mt-10" aria-labelledby="pb-h">
					<h3 id="pb-h" className="text-2xl">Playbooks for these tasks</h3>
					<ul className="mt-3 grid gap-3">
						{top.map(({ name, book }) => (
							<li key={name}>
								{book ? (
									<Card href={`/playbooks/${book.slug}`} title={book.title}><span className="block text-muted">For: {name}</span><span className="block text-muted">{book.summary}</span>{book.review === "draft" && <Draft />}</Card>
								) : <p className="rounded-xl border-2 border-line p-4"><strong>{name}</strong><span className="block text-muted">No playbook yet.</span></p>}
							</li>
						))}
					</ul>
				</section>
				<section className="mt-10" aria-labelledby="pl-h">
					<h3 id="pl-h" className="text-2xl">Want your AI tool to help?</h3>
					<p className="mt-2 text-muted">Type this line in Claude Code. Then ask it to find tasks to hand over.</p>
					<div className="mt-3"><CopyLine text={INSTALL} /></div>
				</section>
				<p className="mt-8"><a className="font-semibold" href={`/start/work/map${window.location.search}`}>See your full job map</a></p>
				<div className="mt-4"><Ghost onClick={() => { setDone(false); setStep(0); }}>Change my answers</Ghost></div>
			</div>
		);
	}

	const t = step >= 2 ? tasks[step - 2] : undefined;
	const task = t && dom ? dom.tasks[t.i] : undefined;
	const canNext = step === 0 ? !!domain : step === 1 ? tasks.length > 0 : true;

	return (
		<div>
			<Progress at={step + 1} of={Math.max(total, 3)} />
			{step === 0 && (
				<div className="mt-4">
					<StepHeading step={step}>Which work is closest to yours?</StepHeading>
					<div className="mt-4 grid gap-3">
						{domains.map((d) => (
							<Choice key={d.slug} on={domain === d.slug} note={d.roles.slice(0, 2).join(", ")} onPick={() => { if (d.slug !== domain) setTasks([]); setDomain(d.slug); }}>{d.title}</Choice>
						))}
					</div>
				</div>
			)}
			{step === 1 && dom && (
				<fieldset className="mt-4">
					<legend><StepHeading step={step}>Which of these do you do?</StepHeading></legend>
					<p className="mt-2 text-muted">Tick every one that repeats in your week.</p>
					<div className="mt-4 grid gap-3">
						{dom.tasks.map((x, i) => (
							<Choice key={x.task} on={tasks.some((k) => k.i === i)} onPick={() => toggle(i)}>{x.task}</Choice>
						))}
					</div>
				</fieldset>
			)}
			{t && task && (
				<div className="mt-4">
					<StepHeading step={step}>{task.task}</StepHeading>
					<p className="mt-2 text-muted">We filled in a guess. Change anything that is not true for you.</p>
					<Group label="How often?">
						{taskFrequencies.map((f) => <Choice key={f} on={t.frequency === f} onPick={() => upd(t.i, { frequency: f })}>{frequencyLabel[f]}</Choice>)}
					</Group>
					<Group label="How long does it take each time?">
						{minuteChoices(task.minutes).map((m) => <Choice key={m} on={t.minutes === m} onPick={() => upd(t.i, { minutes: m })}>{minutesLabel(m)}</Choice>)}
					</Group>
					<Group label="If AI gets it wrong, how bad is it?">
						{harmLevels.map((h) => <Choice key={h} on={t.harm === h} onPick={() => upd(t.i, { harm: h })}>{harmLabel[h]}</Choice>)}
					</Group>
					<Group label="Where does the information live? Pick all that apply, or none if you paste it in yourself.">
						{dataTools.map((d: Tool) => (
							<Choice key={d} on={t.tools.includes(d)} onPick={() => upd(t.i, { tools: t.tools.includes(d) ? t.tools.filter((x) => x !== d) : [...t.tools, d] })}>{toolLabel[d]}</Choice>
						))}
					</Group>
				</div>
			)}
			<div className="mt-8 flex flex-wrap gap-3">
				{step > 0 && <Ghost onClick={() => setStep(step - 1)}>Back</Ghost>}
				<Primary onClick={() => canNext && next()}>{step + 1 >= total && step >= 2 ? "Show my tasks" : "Next"}</Primary>
			</div>
			{!canNext && <p role="status" className="mt-3 text-muted">{step === 0 ? "Pick one to go on." : "Tick at least one task to go on."}</p>}
		</div>
	);
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
	return (
		<fieldset className="mt-6">
			<legend className="font-semibold">{label}</legend>
			<div className="mt-2 grid gap-2 sm:grid-cols-2">{children}</div>
		</fieldset>
	);
}
