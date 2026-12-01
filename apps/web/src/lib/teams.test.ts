import { describe, expect, it } from "vitest";
import { decodeBundle, encodeBundle } from "./teams";

const known = ["a-one", "b-two", "c-three"];
describe("team bundle in the URL", () => {
	it("round-trips in content order", () => {
		expect(decodeBundle(encodeBundle(["c-three", "a-one"]), known)).toEqual(["a-one", "c-three"]);
	});
	it("drops unknown slugs, repeats and junk", () => {
		expect(decodeBundle("?p=a-one,a-one,<script>,nope,,b-two", known)).toEqual(["a-one", "b-two"]);
		expect(decodeBundle("", known)).toEqual([]);
		expect(encodeBundle([])).toBe("");
	});
});
