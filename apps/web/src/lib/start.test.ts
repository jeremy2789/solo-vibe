import { expect, test } from "vitest";
import { decodeBuilder, decodeWork, encodeBuilder, encodeWork, type WorkProfile } from "./start";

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
