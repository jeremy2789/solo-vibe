import type { WebContent } from "@vibe-to-prod/build";
import content from "@vibe-to-prod/build/content.json" with { type: "json" };
import { Marked } from "marked";

export const data = content as WebContent;

export const slug = (id: string): string => id.slice(id.indexOf("/") + 1);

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

/** The prompt text of a "Tell your agent" section, without the wrapping quote marks. */
export const promptOf = (sections: Section[]): string | undefined =>
	sections
		.find((s) => s.heading === TELL)
		?.markdown.trim()
		.replace(/^["“]|["”]$/g, "")
		.replace(/(?<!\n)\n(?!\n)/g, " "); // single line wraps are not real breaks; blank lines stay

export const conceptByCheck = (concept: string) => data.concepts.find((c) => c.id === concept);

/** Short lesson name: the title up to " (". */
export const shortName = (title: string): string => title.split(" (")[0];
