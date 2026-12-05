
import { describe, it, expect } from "vitest";
import { linearSearch } from "./linear-search";
import unsortedValues from "../unsorted-decimal-array.json";

describe("Linear Search", () => {
    it("finds the first occurrence of 694.76", () => {
        expect(linearSearch(unsortedValues, 694.76)).toBe(999);
    });

    it("returns undefined when the target is missing", () => {
        expect(linearSearch(unsortedValues, -1)).toBeUndefined();
    });
});
