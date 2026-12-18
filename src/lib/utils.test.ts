import { describe, expect, it } from "vitest";
import { cn } from "./utils";

describe("cn", () => {
  it("merges conflicting Tailwind classes", () => {
    expect(cn("tw:p-2", "tw:p-4")).toBe("tw:p-4");
  });
});
