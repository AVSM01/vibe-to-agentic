import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";

describe("non-commercial licensing", () => {
  it("code is under PolyForm Noncommercial 1.0.0 with AVSM01 as licensor", () => {
    const l = readFileSync("LICENSE", "utf8");
    expect(l).toContain("PolyForm Noncommercial License 1.0.0");
    expect(l).toMatch(/Required Notice: Copyright \(c\) 2026 AVSM01/);
    expect(l).not.toMatch(/MIT License|Apache License/);
  });
  it("lesson content is CC BY-NC 4.0, credited to AVSM01", () => {
    const l = readFileSync("LICENSE-CONTENT", "utf8");
    expect(l).toContain("CC BY-NC 4.0");
    expect(l).toContain("creativecommons.org/licenses/by-nc/4.0");
    expect(l).toContain("Vibe to Agentic by AVSM01");
    expect(l).not.toMatch(/including\s+commercially/);
  });
  it("README and package.json say the same, and not MIT", () => {
    const r = readFileSync("README.md", "utf8");
    expect(r).toContain("PolyForm Noncommercial");
    expect(r).toContain("CC BY-NC 4.0");
    expect(r).not.toMatch(/\bMIT\b\]|\[MIT/);
    expect(JSON.parse(readFileSync("package.json", "utf8")).license).toBe("SEE LICENSE IN LICENSE");
  });
});
