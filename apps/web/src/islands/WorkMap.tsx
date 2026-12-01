import { rankTasks, taskFit } from "@vibe-to-prod/engine/task-fit";
import { useState } from "react";
import { dict, l, type Locale } from "../i18n";
import { decodeWork } from "../lib/start";
import { Card, Draft } from "./ui";

interface Domain { slug: string; title: string; tasks: { task: string; frequency: string; minutes: number; playbook?: string }[] }
interface Level { id: string; order: number; title: string }
interface Playbook { slug: string; title: string; ladder_level: number; summary: string; review: string }
interface Props { locale: Locale; domains: Domain[]; levels: Level[]; playbooks: Playbook[] }

const slugOf = (id?: string) => id?.slice(id.indexOf("/") + 1);
const order = ["start-here", "add-checks", "nice-to-have", "keep-it-yours"] as const;

export default function WorkMap({ locale, domains, levels, playbooks }: Props) {
	const T = dict(locale);
	const m = T.workMap;
	const [init] = useState(() => {
		if (typeof window === "undefined") return undefined;
		const dom = domains.find((x) => x.slug === new URLSearchParams(window.location.search).get("d"));
		if (!dom) return undefined;
		const tasks = decodeWork(window.location.search, dom.tasks.length).tasks;
		return tasks.length ? { dom, tasks } : undefined;
	});
	if (!init) {
		return (
			<div className="mt-6 rounded-xl border-2 border-line bg-card p-4" role="status">
				<p className="text-xl font-semibold">{m.needQuiz}</p>
				<p className="mt-2 text-muted">{m.needQuizNote}</p>
				<a className="mt-3 inline-block min-h-12 font-semibold" href={l(locale, "/start/work")}>{m.takeQuiz}</a>
			</div>
		);
	}
	const { dom, tasks } = init;
	const ranked = rankTasks(tasks.map((t) => ({ name: dom.tasks[t.i].task, book: playbooks.find((p) => p.slug === slugOf(dom.tasks[t.i].playbook)), ...taskFit({ task: dom.tasks[t.i].task, frequency: t.frequency, minutes: t.minutes, harm: t.harm, data_tools: t.tools }, locale) })));
	const worksAs = (n: number) => <span className="block text-muted">{T.work.worksAs} {levels.find((x) => x.order === n)?.title}{T.work.step(n)}</span>;
	const back = typeof window === "undefined" ? "" : window.location.search;
	return (
		<div>
			<p className="mt-3 text-muted">{m.lead(dom.title, ranked.length)}</p>
			{order.map((q) => {
				const items = ranked.filter((r) => r.quadrant === q);
				if (!items.length) return null;
				return (
					<section key={q} className="mt-8" aria-labelledby={`q-${q}`} data-quadrant={q}>
						<h2 id={`q-${q}`} className="text-2xl">{T.work.quadrants[q].title}</h2>
						<p className="mt-1 text-muted">{T.work.quadrants[q].note}</p>
						<ul className="mt-4 grid gap-4">
							{items.map((r) => {
								const lv = levels.find((l) => l.id === r.levelId);
								return (
									<li key={r.name} className="rounded-xl border-2 border-line bg-card p-4" data-task-fit={q}>
										<h3 className="text-xl">{r.name}</h3>
										<p className="mt-2" data-reason>{r.reason}</p>
										{lv && <p className="mt-2" data-level-title><strong>{T.work.aiLevel} <a href={l(locale, `/ai-ladder#${slugOf(lv.id)}`)}>{lv.title}</a>{T.work.step(lv.order)}</strong></p>}
										<div className="mt-3">
											{r.book ? <Card href={l(locale, `/playbooks/${r.book.slug}`)} title={r.book.title}><span className="block text-muted">{r.book.summary}</span>{worksAs(r.book.ladder_level)}{r.book.review === "draft" && <Draft />}</Card> : <p className="text-muted">{T.common.noPlaybook}</p>}
										</div>
									</li>
								);
							})}
						</ul>
					</section>
				);
			})}
			<p className="mt-8"><a className="font-semibold" href={l(locale, `/start/work${back}`)}>{m.backTop}</a></p>
		</div>
	);
}
