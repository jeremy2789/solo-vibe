import { expect, test } from "vitest";
import { builderQuestionIds, coreQuestionIds, decodeBuilder, decodeWork, encodeBuilder, encodeWork, refineQuestionIds, type WorkProfile } from "./start";

test("builder profile round-trips and drops junk", () => {
	const q = encodeBuilder({ where: "live", answers: { audience: "public", money: "one-off" } });
	expect(decodeBuilder(q)).toEqual({ where: "live", answers: { audience: "public", money: "one-off" } });
	expect(decodeBuilder("s=x&audience=nope&idea=hi")).toEqual({ where: undefined, answers: {} });
});

test("work profile round-trips and drops bad tasks", () => {
	const p: WorkProfile = { domain: "customer-support", tasks: [{ i: 1, frequency: "weekly", minutes: 45, harm: "medium", tools: ["email", "crm"] }] };
	expect(decodeWork(encodeWork(p), 5)).toEqual(p);
	expect(decodeWork("t=9~daily~10~low~&t=0~hourly~10~low~&t=0~daily~0~low~", 5).tasks).toEqual([]);
});

test("quiz asks 7 core questions; audience and region are refine answers; old 9-answer links still decode", () => {
	expect(coreQuestionIds).toEqual(["users", "login", "money", "data", "phone", "live", "ai"]);
	expect(refineQuestionIds).toEqual(["audience", "region"]);
	expect([...coreQuestionIds, ...refineQuestionIds].sort()).toEqual([...builderQuestionIds].sort());
	const old = "s=idea&audience=public&users=hundreds&login=roles&money=subscriptions&data=personal&region=us&phone=website&live=no&ai=none";
	const p = decodeBuilder(old);
	expect(Object.keys(p.answers).sort()).toEqual([...builderQuestionIds].sort());
	expect(decodeBuilder(encodeBuilder(p))).toEqual(p);
});
