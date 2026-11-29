import { describe, expect, it } from "vitest";
import { promptOf, render, safeHref, shortName } from "./content";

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
