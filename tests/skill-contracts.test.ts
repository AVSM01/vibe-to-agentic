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

  it("asks about the learner's business and stack (vta-start)", () => {
    const md = read("vta-start");
    expect(md).toMatch(/business/i);
    expect(md).toMatch(/stack/i);
  });
});

describe("vta-learn contract", () => {
  it("teaches one lesson from the repo with quizzes at each stage", () => {
    const md = read("vta-learn");
    expect(md).toMatch(/one lesson/i);
    expect(md).toContain("raw.githubusercontent.com/Shaktidev01/vibe-to-agentic/main");
    for (const stage of ['"pre"', '"check"', '"post"']) expect(md).toContain(stage);
  });

  it("records progress and queues weak lessons for review", () => {
    const md = read("vta-learn");
    expect(md).toContain("Progress log");
    expect(md).toContain("Review queue");
  });

  it("adapts the build to the learner's stack and business", () => {
    expect(read("vta-learn")).toMatch(/adapt/i);
  });

  it("teaches Track 2 linked sessions from AI Engineering from Scratch", () => {
    const md = read("vta-learn");
    expect(md).toContain("Track 2");
    expect(md).toContain("ai-engineering-from-scratch");
    expect(md).toContain("linked");
  });

  it("pushes back on endless research", () => {
    expect(read("vta-learn")).toMatch(/stop researching/i);
  });

  it("warns that progress can't be saved without a working folder", () => {
    expect(read("vta-learn")).toMatch(/(no|without a) working folder[^.]*can(no|')t be saved/i);
  });
});

describe("vta-check contract", () => {
  it("runs a 10-question quiz for a phase or track and queues weak lessons", () => {
    const md = read("vta-check");
    expect(md).toMatch(/phase/i);
    expect(md).toMatch(/track/i);
    expect(md).toContain("10 questions");
    expect(md).toContain("Review queue");
  });
});

describe("vta-review contract", () => {
  it("grades the week, names one fix and plans next week in VTA-LEARNING.md", () => {
    const md = read("vta-review");
    expect(md).toMatch(/week/i);
    expect(md).toMatch(/grade/i);
    expect(md).toMatch(/one thing to fix/i);
    expect(md).toMatch(/next week/i);
    expect(md).toContain("VTA-LEARNING.md");
  });
});
