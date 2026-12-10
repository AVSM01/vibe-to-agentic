import { describe, it, expect } from "vitest";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
const curriculum = JSON.parse(readFileSync(join(root, "curriculum.json"), "utf8"));
const p02 = curriculum.units.find((u: { id: string }) => u.id === "p02");

describe("Phase 2 content", () => {
  it("registers 12 written lessons", () => {
    expect(p02.lessons).toHaveLength(12);
    expect(p02.lessons.every((l: { status: string }) => l.status === "written")).toBe(true);
  });

  it("chains prerequisites from the end of Phase 1", () => {
    expect(p02.lessons[0].prereqs).toEqual(["p01-l14"]);
    p02.lessons.slice(1).forEach((l: { prereqs: string[] }, i: number) => {
      expect(l.prereqs).toEqual([p02.lessons[i].id]);
    });
  });

  it("has a lesson.md and quiz.json for every lesson", () => {
    for (const l of p02.lessons) {
      expect(existsSync(join(root, l.path, "lesson.md")), `${l.id} lesson.md`).toBe(true);
      expect(existsSync(join(root, l.path, "quiz.json")), `${l.id} quiz.json`).toBe(true);
    }
  });

  it("keeps the current-Next.js facts learners rely on", () => {
    const routing = readFileSync(join(root, p02.lessons[4].path, "lesson.md"), "utf8");
    expect(routing).toMatch(/await params/);
    const query = readFileSync(join(root, p02.lessons[8].path, "lesson.md"), "utf8");
    expect(query).toMatch(/isPending/);
    expect(query).not.toMatch(/isLoading\s*[,}]/);
  });
});

describe("phase 2 lesson 6 embeds explainers safely", () => {
  it("teaches srcDoc with allow-scripts and warns against allow-same-origin", () => {
    const md = readFileSync("phases/02-frontend-engineering/06-server-and-client-components/lesson.md", "utf8");
    expect(md).toContain("srcDoc");
    expect(md).toContain('sandbox="allow-scripts"');
    expect(md).toMatch(/Never add `allow-same-origin`/);
  });
});
