import { en } from "./en";
import { vi } from "./vi";

export type Locale = "en" | "vi";
export const locales: Locale[] = ["en", "vi"];
export const otherLocale = (l: Locale): Locale => (l === "en" ? "vi" : "en");

type Shape<T> = T extends string ? string : T extends (...a: infer A) => infer R ? (...a: A) => R : T extends readonly (infer U)[] ? Shape<U>[] : { [K in keyof T]: Shape<T[K]> };
/** The English dictionary is the shape; `vi: Dict` fails to typecheck when a key is missing. */
export type Dict = Shape<typeof en>;

export const dict = (l: Locale): Dict => (l === "vi" ? vi : en);

/** Locale from a URL or path: `/vi` and `/vi/...` are Vietnamese, everything else English. */
export const localeOf = (url: URL | string): Locale => {
	const p = typeof url === "string" ? url : url.pathname;
	return /^\/vi(\/|$)/.test(p) ? "vi" : "en";
};

/** Site path for a locale. English paths stay as they are; absolute paths get the /vi prefix once. */
export const l = (locale: Locale, path: string): string => {
	if (locale === "en" || !path.startsWith("/") || /^\/vi(\/|$|\?|#)/.test(path)) return path;
	return path === "/" ? "/vi" : `/vi${path}`; // no trailing slash: the host redirects /vi/ to /vi
};

/** The same page in another language. */
export const switchPath = (pathname: string, to: Locale): string => l(to, pathname.replace(/^\/vi(?=\/|$)/, "") || "/");

/** Browser scripts and islands: dictionary for the page the visitor is on. */
export const clientDict = (): Dict => dict(localeOf(window.location.pathname));
