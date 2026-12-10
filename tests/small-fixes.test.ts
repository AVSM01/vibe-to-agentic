import { describe, it, expect } from "vitest";
import { readFileSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { validateLesson } from "../scripts/lib/lesson.js";
import { validateSkill } from "../scripts/lib/skill.js";

const skill = (n: string) => readFileSync(`skills/${n}/SKILL.md`, "utf8");

describe("review queue format", () => {
  const FORMAT = "- (YYYY-MM-DD) (lesson id): (idea missed)";
  it("is defined in vta-start's template and used by vta-learn and vta-check", () => {
    for (const s of ["vta-start", "vta-learn", "vta-check"]) expect(skill(s), s).toContain(FORMAT);
  });
  it("vta-learn picks the oldest by the date in each entry", () => {
    expect(skill("vta-learn")).toMatch(/oldest[^.\n]*date/i);
  });
});

describe("Path statuses", () => {
  it("are Skip, Do or Done; Review is gone", () => {
    expect(skill("vta-start")).toContain("Status is Skip, Do or Done");
    expect(skill("vta-start")).not.toMatch(/Skip, Review/);
  });
});

describe("Track 2 quiz fallback", () => {
  it("vta-learn handles a linked quiz without the 1/3/2 stage split", () => {
    expect(skill("vta-learn")).toMatch(/no `stage`|without stages|isn't split/i);
    expect(skill("vta-learn")).toMatch(/scale[^.\n]*\/2|out of 2/i);
  });
});

describe("check.ts on a broken curriculum.json", () => {
  it("prints the error cleanly instead of a TypeError", () => {
    const dir = mkdtempSync(join(tmpdir(), "vta-"));
    writeFileSync(join(dir, "curriculum.json"), JSON.stringify({ version: 1, referenceStack: "MERN + TypeScript" }));
    const tsx = resolve("node_modules/.bin/tsx"), script = resolve("scripts/check.ts");
    const r = spawnSync(tsx, [script], { cwd: dir, encoding: "utf8" });
    const out = r.stdout + r.stderr;
    expect(r.status).toBe(1);
    expect(out).toContain("units");
    expect(out).not.toMatch(/TypeError|at .*\.ts:\d+/);
  });
});

describe("validateLesson ignores fenced code", () => {
  const head = "# T\n\n**Type:** Build\n**Prerequisites:** none\n**Time:** 5\n\n";
  const full = ["The problem", "The concept", "Build it", "Understand it", "Verify it", "Ship it", "Exercises"];
  it("does not count a heading inside a code fence as a section", () => {
    const md = head + full.filter((s) => s !== "Ship it").map((s) => `## ${s}\n`).join("\n") + "\n```md\n## Ship it\n```\n";
    expect(validateLesson(md, "x").join("\n")).toContain('missing section "## Ship it"');
  });
  it("does not count a # comment inside a code fence as the title", () => {
    const md = "**Type:** Build\n**Prerequisites:** none\n**Time:** 5\n\n```bash\n# a comment\n```\n" + full.map((s) => `## ${s}\n`).join("\n");
    expect(validateLesson(md, "x").join("\n")).toContain("missing a level-1 title");
  });
});

describe("validateSkill name format", () => {
  const md = (name: string) => `---\nname: ${name}\ndescription: "ok"\n---\nbody`;
  it("rejects uppercase and underscores", () => {
    expect(validateSkill(md("Vta_Start"), "Vta_Start", "p").join("\n")).toMatch(/lowercase letters, numbers and hyphens/);
  });
  it("rejects names over 64 characters", () => {
    const n = "a".repeat(65);
    expect(validateSkill(md(n), n, "p").join("\n")).toMatch(/64/);
  });
  it("accepts vta-start", () => {
    expect(validateSkill(md("vta-start"), "vta-start", "p")).toEqual([]);
  });
});

describe("p00-l03 repo name", () => {
  it("curriculum ships the repo the lesson actually creates", () => {
    const c = JSON.parse(readFileSync("curriculum.json", "utf8"));
    const l = c.units.flatMap((u: any) => u.lessons).find((x: any) => x.id === "p00-l03");
    expect(l.ships).toContain("vibe-to-agentic-journey");
    expect(l.ships).not.toMatch(/vibe-to-agentic repo/);
  });
});

describe("repo owner", () => {
  it("skills, README and docs point at AVSM01/vibe-to-agentic, not the old owner", () => {
    for (const f of ["README.md", "skills/vta-start/SKILL.md", "skills/vta-learn/SKILL.md", "skills/vta-check/SKILL.md"]) {
      const md = readFileSync(f, "utf8");
      expect(md, f).not.toContain("Shaktidev01");
      expect(md, f).toContain("AVSM01/vibe-to-agentic");
    }
  });
});
