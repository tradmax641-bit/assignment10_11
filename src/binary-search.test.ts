
import { describe, it, expect } from "vitest";
import { binarySearch } from "./binary-search";
import sortedValues from "../sorted-decimal-array.json";

describe("Binary Search", () => {
    it("finds 999.85", () => {
        expect(binarySearch(sortedValues, 999.85)).toBe(999);
    });

    it("returns undefined when the target is missing", () => {
        expect(binarySearch(sortedValues, -1)).toBeUndefined();
    });
});
