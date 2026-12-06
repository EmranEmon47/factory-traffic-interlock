import { describe, expect, it } from "vitest";
import { cn } from "./utils";

describe("class name utility", () => {
  it("combines and resolves Tailwind classes", () => {
    expect(cn("px-2", "px-4", false && "hidden")).toBe("px-4");
  });
});
