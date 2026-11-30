import { describe, expect, it } from "vitest";
import { dataFor, headingOf, isTell, langAttr, promptOf, render, safeHref, shortName, untranslated } from "./content";

const a = (md: string) => render(md);

describe("link guard", () => {
	it("keeps https, mailto, root, relative and hash links", () => {
		for (const h of ["https://x.com", "mailto:a@b.co", "/checks/foo", "./a", "../a", "#top"]) {
			expect(a(`[t](${h})`)).toContain(`<a href="${h}"`);
		}
	});
	it("renders bare relative hrefs as plain text", () => {
		expect(safeHref.test("checks/foo")).toBe(false);
		expect(a("[t](checks/foo)")).not.toContain("<a");
	});
	it("renders javascript: (mixed case and entity-encoded) as plain text", () => {
		expect(a("[t](JaVaScRiPt:alert(1))")).not.toContain("<a");
		expect(a("[t](&#106;avascript:alert(1))")).not.toContain("<a");
	});
	it("escapes raw HTML", () => {
		const out = a("<script>alert(1)</script>");
		expect(out).not.toContain("<script>");
		expect(out).toContain("&lt;script&gt;");
	});
});

describe("[CHECK] marker", () => {
	it("becomes inline code in prose but not inside fenced code", () => {
		expect(a("Do [CHECK] now")).toContain("<code>[CHECK]</code>");
		const fenced = a("```\n[CHECK]\n```");
		expect(fenced).not.toContain("<code>[CHECK]</code>");
		expect(fenced).toContain("[CHECK]");
	});
});

describe("promptOf", () => {
	const s = (markdown: string) => [{ heading: "Tell your agent", markdown }];
	it("joins wrapped lines, keeps paragraph breaks, strips quotes", () => {
		expect(promptOf(s('"one\ntwo\n\nthree"'))).toBe("one two\n\nthree");
	});
	it("is undefined without the section", () => {
		expect(promptOf([{ heading: "x", markdown: "y" }])).toBeUndefined();
	});
});

it("shortName cuts at ' ('", () => {
	expect(shortName("Backups (the safety net)")).toBe("Backups");
	expect(shortName("Plain")).toBe("Plain");
});

describe("Vietnamese loader", () => {
	it("serves content.vi.json on Vietnamese pages, same ids in the same order as English", () => {
		const ids = (l: "en" | "vi") => dataFor(l).concepts.map((c) => c.id);
		expect(ids("vi")).toEqual(ids("en"));
		expect(dataFor("vi").concepts.every((c) => ["vi", "en"].includes((c as { lang?: string }).lang ?? ""))).toBe(true);
	});
	it("flags only English items on a Vietnamese page", () => {
		expect(untranslated("vi", { lang: "en" })).toBe(true);
		expect(untranslated("vi", {})).toBe(true);
		expect(untranslated("vi", { lang: "vi" })).toBe(false);
		expect(untranslated("en", { lang: "en" })).toBe(false);
		expect(langAttr("vi", { lang: "en" })).toBe("en");
		expect(langAttr("vi", { lang: "vi" })).toBeUndefined();
	});
	it("matches the Tell your agent heading, which stays English in the data", () => {
		expect(isTell("Tell your agent")).toBe(true);
		expect(isTell("Other")).toBe(false);
	});
	it("shows a heading as is in English and when no label is known", () => {
		expect(headingOf("en", "Why it matters")).toBe("Why it matters");
		expect(headingOf("vi", "A heading nobody mapped")).toBe("A heading nobody mapped");
	});
});
