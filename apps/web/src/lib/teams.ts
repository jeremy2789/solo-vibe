/** The team bundle lives in the URL as playbook slugs only: `?p=a,b`. Unknown slugs and repeats are dropped. */
export const decodeBundle = (search: string, known: readonly string[]): string[] => {
	const raw = new URLSearchParams(search).get("p") ?? "";
	const picked = new Set(raw.split(",").filter((s) => known.includes(s)));
	return known.filter((s) => picked.has(s)); // content order, so the same bundle always has the same address
};
export const encodeBundle = (slugs: readonly string[]): string => (slugs.length ? `?p=${slugs.join(",")}` : "");
