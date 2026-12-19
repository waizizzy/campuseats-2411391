import { describe, it, expect } from "vitest";
import { filterMenuByCategory } from "../features.js";

const menu = [
  { id: "1", name: "Nasi Lemak", category: "Rice" },
  { id: "2", name: "Chicken Rice", category: "Rice" },
  { id: "3", name: "Orange Juice", category: "Drinks" },
];

describe("filterMenuByCategory", () => {
  it("returns only items from the selected category", () => {
    const result = filterMenuByCategory(menu, "Rice");

    expect(result).toHaveLength(2);
    expect(result.every((item) => item.category === "Rice")).toBe(true);
  });

  it("returns all items when category is All", () => {
    const result = filterMenuByCategory(menu, "All");

    expect(result).toEqual(menu);
  });

  it("returns an empty array for an unknown category", () => {
    const result = filterMenuByCategory(menu, "Desserts");

    expect(result).toEqual([]);
  });
});
