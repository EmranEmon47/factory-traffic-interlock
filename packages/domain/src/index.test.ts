import { describe, expect, it } from "vitest";
import * as domain from "./index.js";

describe("domain package foundation", () => {
  it("exposes a framework-independent entry point", () => {
    expect(domain).toBeDefined();
  });
});
