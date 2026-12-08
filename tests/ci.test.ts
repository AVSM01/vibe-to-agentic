import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";

describe("Node version", () => {
  it("package.json engines require Node 22.12+, which vitest needs", () => {
    expect(JSON.parse(readFileSync("package.json", "utf8")).engines.node).toBe(">=22.12");
  });
  it("CI runs Node 22", () => {
    expect(readFileSync(".github/workflows/check.yml", "utf8")).toMatch(/node-version: 22\b/);
  });
});
