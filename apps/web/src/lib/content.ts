import type { WebContent, WebContentVi } from "@vibe-to-prod/build";
import content from "@vibe-to-prod/build/content.json" with { type: "json" };
import vi from "@vibe-to-prod/build/content.vi.json" with { type: "json" };
import { Marked } from "marked";
import type { Locale } from "../i18n";

type Langed = { lang?: "vi" | "en" };

export const data = content as WebContent;
// content.vi.json has the same shape as content.json, plus `lang` on every item and `headings`.
const viData = vi as unknown as WebContentVi;
export const dataFor = (locale: Locale): WebContent => (locale === "vi" ? (viData as unknown as WebContent) : data);
/** Section headings stay English in the data; content.vi.json carries `headings` (English to Vietnamese label). */
export const headingOf = (locale: Locale, heading: string): string => (locale === "vi" ? viData.headings[heading] : undefined) ?? heading;
/** True when a Vietnamese page shows English text (no translation yet). */
// `object`, not Langed: WebContent item types have no `lang`; only content.vi.json items carry it.
export const untranslated = (locale: Locale, item: object): boolean => locale === "vi" && ((item as Langed).lang ?? "en") === "en";
export const langAttr = (locale: Locale, item: object): "en" | undefined => (untranslated(locale, item) ? "en" : undefined);

/** Anchor id for a section, from its English heading (headings stay English in the data). */
export const sectionId = (heading: string): string => `s-${heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;

export const slug = (id: string): string => id.slice(id.indexOf("/") + 1);

/** The item a `[slug]` route serves, from the page's own language. Ids are the same in both languages. */
export const bySlug = <T extends { id: string }>(list: T[], param: string | undefined): T => {
	const found = list.find((i) => slug(i.id) === param);
	if (!found) throw new Error(`No content item for slug ${param}`);
	return found;
};

// Content is our own reviewed Markdown, but raw HTML is escaped anyway so it can never inject.
const esc = (s: string): string =>
	s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// Allowed hrefs: http(s), mailto, root-relative "/", "./" or "../", and "#". Anything else (javascript:, bare "checks/foo") renders as plain text.
export const safeHref = /^(https?:|mailto:|\/|\.\.?\/|#)/i;
const md = new Marked({
	renderer: {
		html: ({ text }) => esc(text),
		// [CHECK] is a to-do marker in the playbooks; show it as code, but only in prose (code blocks never hit this).
		text(t) {
			const out = "tokens" in t && t.tokens ? this.parser.parseInline(t.tokens) : "escaped" in t && t.escaped ? t.text : esc(t.text);
			return out.replace(/\[CHECK\]/g, "<code>[CHECK]</code>");
		},
		link({ href, title, tokens }) {
			const inner = this.parser.parseInline(tokens);
			return safeHref.test(href.trim()) ? `<a href="${esc(href)}"${title ? ` title="${esc(title)}"` : ""}>${inner}</a>` : inner;
		},
	},
});
export const render = (markdown: string): string => md.parse(markdown, { async: false });

type Section = { heading: string; markdown: string };
export const TELL = "Tell your agent";
export const isTell = (heading: string): boolean => heading === TELL; // section headings stay English in content.vi.json

/** The prompt text of a "Tell your agent" section, without the wrapping quote marks. */
export const promptOf = (sections: Section[]): string | undefined =>
	sections
		.find((s) => isTell(s.heading))
		?.markdown.trim()
		.replace(/^["“]|["”]$/g, "")
		.replace(/(?<!\n)\n(?!\n)/g, " "); // single line wraps are not real breaks; blank lines stay

export const conceptByCheck = (d: WebContent, concept: string) => d.concepts.find((c) => c.id === concept);

/** Short lesson name: the title up to " (". */
export const shortName = (title: string): string => title.split(" (")[0];
