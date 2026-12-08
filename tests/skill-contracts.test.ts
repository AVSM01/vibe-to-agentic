import { describe, it, expect } from "vitest";
import { existsSync, readFileSync } from "node:fs";

const read = (name: string): string => {
  const path = `skills/${name}/SKILL.md`;
  expect(existsSync(path), `${path} should exist`).toBe(true);
  return readFileSync(path, "utf8");
};

describe("vta-start contract", () => {
  it("writes VTA-LEARNING.md with the six sections in order", () => {
    const md = read("vta-start");
    expect(md).toContain("VTA-LEARNING.md");
    const sections = ["## Mission", "## Stack", "## Placement", "## Path", "## Progress log", "## Review queue"];
    const positions = sections.map((s) => md.indexOf(s));
    positions.forEach((p, i) => expect(p, sections[i]).toBeGreaterThan(-1));
    expect([...positions].sort((a, b) => a - b)).toEqual(positions);
  });

  it("offers resume, re-place and start over, and never overwrites silently", () => {
    const md = read("vta-start");
    for (const option of ["Resume", "Re-run placement", "Start over"]) expect(md).toContain(option);
    expect(md).toMatch(/never[^.\n]*overwrite/i);
  });

  it("asks about the learner's business and stack", () => {
    const md = read("vta-start");
    expect(md).toMatch(/business/i);
    expect(md).toMatch(/stack/i);
  });
});
