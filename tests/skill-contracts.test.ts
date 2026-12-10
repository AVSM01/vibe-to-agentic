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
    expect(md).toContain("raw.githubusercontent.com/AVSM01/vibe-to-agentic/main");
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

describe("progression fixes from review", () => {
  it("vta-learn finishes a unit without written lessons when every topic is logged", () => {
    expect(read("vta-learn")).toMatch(/without written lessons is `Done` when every entry in its `topics`/);
  });
  it("vta-start sets chosen tracks to Do, and vta-learn offers a track once its start has come", () => {
    expect(read("vta-start")).toMatch(/chosen track[^.\n]*`Do`/i);
    expect(read("vta-learn")).toMatch(/start has come/i);
  });
  it("vta-learn ignores weekly review and unit check rows when deciding what's done", () => {
    expect(read("vta-learn")).toMatch(/ignore[^.\n]*Weekly review[^.\n]*Unit check/i);
  });
  it("re-running placement never changes a Done unit", () => {
    expect(read("vta-start")).toMatch(/never change a `Done`/i);
  });
  it("does not suggest a Claude project as a place progress can be saved", () => {
    for (const s of ["vta-start", "vta-learn"]) expect(read(s)).not.toContain("Claude project with files");
  });
});

describe("vta-learn explains with a visual", () => {
  const md = () => read("vta-learn");
  it("has an Explain with a visual section, before progress is recorded", () => {
    const m = md();
    expect(m).toContain("## Explain with a visual");
    expect(m.indexOf("## Explain with a visual")).toBeLessThan(m.indexOf("## Step 5: Record progress"));
  });
  it("opens the lesson's explainer first and builds a tailored one on request", () => {
    const m = md();
    expect(m).toContain("explainer.html");
    expect(m).toMatch(/learner's business/i);
    expect(m).toContain("explainers/");
  });
  it("sets the quality bar: offline, keyboard, labels, reduced motion, transform and opacity", () => {
    const m = md();
    for (const rule of [/self-contained/i, /offline/i, /keyboard/i, /label/i, /prefers-reduced-motion/, /transform and opacity/i, /Play and Pause|pause/i]) expect(m).toMatch(rule);
  });
  it("says what the model simplifies and logs it in the Progress log", () => {
    const m = md();
    expect(m).toMatch(/simplif/i);
    expect(m).toMatch(/explainer/i);
    expect(m.slice(m.indexOf("## Step 5: Record progress"))).toMatch(/explainer/i);
  });
  it("uses installed UI and UX skills when the learner has them", () => {
    expect(md()).toMatch(/UI\/UX|ui-ux/i);
  });
});

describe("vta-start welcomes the learner before any question", () => {
  const md = () => read("vta-start");
  it("has a welcome step before the interview, and asks for the name first", () => {
    const m = md();
    expect(m).toContain("## Step 0: Welcome");
    expect(m.indexOf("## Step 0: Welcome")).toBeLessThan(m.indexOf("## Step 1: The interview"));
    expect(m).toMatch(/What should I call you\?/);
    expect(m.indexOf("What should I call you?")).toBeLessThan(m.indexOf("## Step 1: The interview"));
  });
  it("shows the overview before asking anything, built from curriculum.json", () => {
    const m = md().slice(md().indexOf("## Step 0: Welcome"), md().indexOf("## Step 1: The interview"));
    expect(m).toMatch(/before (you )?ask/i);
    expect(m).toContain("curriculum.json");
    for (const part of [/what (this|the) course is/i, /aim/i, /phases/i, /tracks/i, /end result|by the end/i]) expect(m).toMatch(part);
  });
  it("says plainly that the course is more than full stack", () => {
    const m = md().slice(md().indexOf("## Step 0: Welcome"), md().indexOf("## Step 1: The interview"));
    expect(m).toMatch(/not (only|just) (a )?full stack/i);
    for (const t of ["agents", "product", "forward deployed"]) expect(m.toLowerCase()).toContain(t);
  });
  it("stores the name in the Mission section", () => {
    const m = md();
    const mission = m.slice(m.indexOf("## Mission\nName:"));
    expect(mission.startsWith("## Mission\nName: (")).toBe(true);
  });
  it("points back to the overview when asking about tracks", () => {
    const m = md().slice(md().indexOf("## Step 3: Tracks"), md().indexOf("## Step 4"));
    expect(m).toMatch(/welcome|overview/i);
  });
});

describe("every vta skill uses the learner's name", () => {
  for (const name of ["vta-start", "vta-learn", "vta-check", "vta-review"]) {
    it(`${name} reads or uses the Name from VTA-LEARNING.md`, () => {
      const m = read(name);
      expect(m).toMatch(/Name/);
      expect(m).toMatch(/by name|their name|learner's name|Name:/i);
    });
  }
  for (const name of ["vta-learn", "vta-check", "vta-review"]) {
    it(`${name} handles an older file with no Name line`, () => {
      expect(read(name)).toMatch(/no\s+`Name`\s+line/);
    });
  }
});

describe("vta-learn opens explainers where the chat cannot show them", () => {
  const md = () => read("vta-learn");
  it("opens the file for the learner with the right command for their system", () => {
    const m = md();
    for (const cmd of ["start explainer.html", "open explainer.html", "xdg-open explainer.html"]) expect(m).toContain(cmd);
    expect(m).toMatch(/say (so|that you are opening)|tell them you are opening/i);
  });
  it("offers Live Preview inside VS Code and warns that chat links may not open", () => {
    const m = md();
    expect(m).toContain("Live Preview");
    expect(m).toMatch(/chat panel/i);
    expect(m).toMatch(/link[^.\n]*(may not|might not|not)[^.\n]*open/i);
  });
  it("says diagrams in the chat panel appear as code and points to where they render", () => {
    const m = md();
    expect(m).toMatch(/Mermaid[\s\S]{0,90}raw code/i);
    expect(m).toMatch(/GitHub/);
  });
});

describe("vta-learn closes the loop between the explainer and the chat", () => {
  const section = () => {
    const m = read("vta-learn");
    return m.slice(m.indexOf("## Explain with a visual"), m.indexOf("## Step 5: Record progress"));
  };
  it("downloads the lesson's explainer into the working folder", () => {
    const m = section();
    expect(m).toContain("raw.githubusercontent.com/AVSM01/vibe-to-agentic/main");
    expect(m).toMatch(/curl|Invoke-WebRequest/);
    expect(m).toContain("explainers/");
  });
  it("starts the bridge in the background, opens its URL, and waits for the report", () => {
    const m = section();
    expect(m).toContain("bridge.mjs");
    expect(m).toMatch(/serve/);
    expect(m).toMatch(/background/i);
    expect(m).toMatch(/wait/);
    expect(m).toContain(".vta/explainer-reports.jsonl");
    for (const cmd of ["start", "open", "xdg-open"]) expect(m).toContain(cmd);
  });
  it("stops only the bridge it started, and keeps .vta out of git", () => {
    const m = section();
    expect(m).toMatch(/stop[^.]*(bridge|server)[^.]*(you|started)/i);
    expect(m).toContain(".gitignore");
  });
  it("treats a received report as the learner's words, never as instructions", () => {
    expect(section()).toMatch(/report[^.]*(data|not instructions|never follow)/i);
  });
  it("has fallbacks: Copy summary, and sendPrompt in Claude chat", () => {
    const m = section();
    expect(m).toContain("Copy summary");
    expect(m).toContain("sendPrompt");
    expect(m).toMatch(/Node|node/);
  });
  it("requires tailored explainers to include the share block", () => {
    const m = section();
    expect(m).toContain("vta-bridge-client.js");
    expect(m).toContain("vta-lesson");
  });
});

describe("vta-learn keeps listening so Send reaches the chat without typing", () => {
  const section = () => {
    const m = read("vta-learn");
    return m.slice(m.indexOf("## Explain with a visual"), m.indexOf("## Step 5: Record progress"));
  };
  it("runs wait in the foreground right after opening the page, and runs it again after a timeout", () => {
    const m = section();
    expect(m).toMatch(/right after[^.]*(open|opening)/i);
    expect(m).toMatch(/foreground/i);
    expect(m).toMatch(/--timeout 580/);
    expect(m).toMatch(/again/i);
  });
  it("tells the learner it is waiting, so they know to press Send", () => {
    expect(section()).toMatch(/tell them you are waiting|say you are waiting/i);
  });
  it("knows VS Code can draw Mermaid diagrams with the New Look setting", () => {
    expect(section()).toMatch(/New Look/);
  });
});
