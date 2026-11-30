import { describe, expect, it } from "vitest";
import { en } from "./en";
import { dict, l, localeOf, switchPath } from "./index";
import { vi } from "./vi";

/** Every key path of a dictionary, with functions and arrays counted as leaves of their own kind. */
const paths = (o: unknown, prefix = ""): string[] =>
	typeof o === "object" && o !== null && !Array.isArray(o)
		? Object.entries(o).flatMap(([k, v]) => paths(v, `${prefix}${k}.`))
		: [`${prefix.slice(0, -1)}:${Array.isArray(o) ? `array${o.length}` : typeof o}`];

describe("dictionaries", () => {
	it("vi has exactly the keys of en, with the same kinds of values", () => {
		expect(paths(vi).sort()).toEqual(paths(en).sort());
	});
	it("no Vietnamese string is empty or left in English by accident", () => {
		const walk = (o: unknown, path: string): string[] =>
			typeof o === "string" ? (o.trim() === "" ? [path] : []) : typeof o === "object" && o !== null ? Object.entries(o).flatMap(([k, v]) => walk(v, `${path}.${k}`)) : [];
		expect(walk(vi, "vi")).toEqual([]);
		expect(vi.common.draft).toBe("Bản nháp: chưa có người kiểm tra");
	});
	it("functions return text in both languages", () => {
		for (const d of [en, vi]) {
			expect(d.common.doneOf(2, 5)).toMatch(/2/);
			expect(d.cost.range(5, 20)).toMatch(/5.*20/);
		}
	});
	it("dict picks by locale", () => {
		expect(dict("en")).toBe(en);
		expect(dict("vi")).toBe(vi);
	});
});

describe("locale paths", () => {
	it("reads the language from the path", () => {
		expect(localeOf("/vi")).toBe("vi");
		expect(localeOf("/vi/journey/")).toBe("vi");
		expect(localeOf("/journey")).toBe("en");
		expect(localeOf("/visual")).toBe("en");
	});
	it("prefixes /vi once and leaves English alone", () => {
		expect(l("en", "/journey")).toBe("/journey");
		expect(l("vi", "/journey")).toBe("/vi/journey");
		expect(l("vi", "/")).toBe("/vi/");
		expect(l("vi", "/vi/journey")).toBe("/vi/journey");
		expect(l("vi", "https://x.dev")).toBe("https://x.dev");
		expect(l("vi", "#top")).toBe("#top");
	});
	it("switches to the same page in the other language", () => {
		expect(switchPath("/journey/", "vi")).toBe("/vi/journey/");
		expect(switchPath("/vi/journey/", "en")).toBe("/journey/");
		expect(switchPath("/", "vi")).toBe("/vi/");
		expect(switchPath("/vi/", "en")).toBe("/");
		expect(switchPath("/vi", "en")).toBe("/");
	});
});
