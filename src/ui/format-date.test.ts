import { describe, expect, it } from "vitest";

import { formatDate } from "./format-date";

describe("formatDate", () => {
  it.each([
    ["2025-10-12", "12 жовтня 2025"],
    ["2025-01-01", "1 січня 2025"],
    ["2024-02-29", "29 лютого 2024"],
    ["2024-12-31", "31 грудня 2024"],
  ] as const)("показує %s як «%s»", (input, expected) => {
    expect(formatDate(input)).toBe(expected);
  });

  it("не додає «р.» після року", () => {
    expect(formatDate("2025-10-12")).not.toContain("р.");
  });
});
