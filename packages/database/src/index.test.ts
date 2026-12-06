import { afterAll, describe, expect, it } from "vitest";
import { prisma, verifyDatabaseConnection } from "./index.js";

describe("database package foundation", () => {
  afterAll(async () => prisma.$disconnect());

  it("connects to the configured database", async () => {
    await expect(verifyDatabaseConnection()).resolves.toBeUndefined();
  });
});
