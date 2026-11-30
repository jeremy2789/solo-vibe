import { rankTasks, taskFit } from "@vibe-to-prod/engine/task-fit";
import { useState } from "react";
import { decodeWork, quadrantHeading } from "../lib/start";
import { Card, Draft } from "./ui";

interface Domain { slug: string; title: string; tasks: { task: string; frequency: string; minutes: number; playbook?: string }[] }
interface Level { id: string; order: number; title: string }
interface Playbook { slug: string; title: string; summary: string; review: string }
interface Props { domains: Domain[]; levels: Level[]; playbooks: Playbook[] }

const slugOf = (id?: string) => id?.slice(id.indexOf("/") + 1);
const order = ["start-here", "add-checks", "nice-to-have", "keep-it-yours"] as const;

export default function WorkMap({ domains, levels, playbooks }: Props) {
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
				<p className="text-xl font-semibold">Take the quiz first</p>
				<p className="mt-2 text-muted">We need to know which tasks you do. It takes about two minutes.</p>
				<a className="mt-3 inline-block min-h-12 font-semibold" href="/start/work">Take the quiz</a>
			</div>
		);
	}
	const { dom, tasks } = init;
	const ranked = rankTasks(tasks.map((t) => ({ name: dom.tasks[t.i].task, book: playbooks.find((p) => p.slug === slugOf(dom.tasks[t.i].playbook)), ...taskFit({ task: dom.tasks[t.i].task, frequency: t.frequency, minutes: t.minutes, harm: t.harm, data_tools: t.tools }) })));
	const back = typeof window === "undefined" ? "" : window.location.search;
	return (
		<div>
			<p className="mt-3 text-muted">{dom.title}. All {ranked.length} task{ranked.length === 1 ? "" : "s"} you ticked, in four groups. AI drafts. You decide.</p>
			{order.map((q) => {
				const items = ranked.filter((r) => r.quadrant === q);
				if (!items.length) return null;
				return (
					<section key={q} className="mt-8" aria-labelledby={`q-${q}`} data-quadrant={q}>
						<h2 id={`q-${q}`} className="text-2xl">{quadrantHeading[q].title}</h2>
						<p className="mt-1 text-muted">{quadrantHeading[q].note}</p>
						<ul className="mt-4 grid gap-4">
							{items.map((r) => {
								const lv = levels.find((l) => l.id === r.levelId);
								return (
									<li key={r.name} className="rounded-xl border-2 border-line bg-card p-4" data-task-fit={q}>
										<h3 className="text-xl">{r.name}</h3>
										<p className="mt-2" data-reason>{r.reason}</p>
										{lv && <p className="mt-2" data-level-title><strong>AI level: <a href={`/ai-ladder#${slugOf(lv.id)}`}>{lv.title}</a> (step {lv.order} of 6).</strong></p>}
										<div className="mt-3">
											{r.book ? <Card href={`/playbooks/${r.book.slug}`} title={r.book.title}><span className="block text-muted">{r.book.summary}</span>{r.book.review === "draft" && <Draft />}</Card> : <p className="text-muted">No playbook yet.</p>}
										</div>
									</li>
								);
							})}
						</ul>
					</section>
				);
			})}
			<p className="mt-8"><a className="font-semibold" href={`/start/work${back}`}>Back to my top 3</a></p>
		</div>
	);
}
