import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";

describe("lesson fixes from review", () => {
  it("p00-l02 gives PowerShell commands, the Windows default terminal", () => {
    const md = readFileSync("phases/00-mindset-and-setup/02-terminal-and-files/lesson.md", "utf8");
    const build = md.slice(md.indexOf("## Build it"), md.indexOf("## Understand it"));
    expect(build).toContain("New-Item");
    expect(build).toMatch(/mkdir notes; mkdir projects|mkdir notes, projects/);
  });
  it("p01-l13 describes innerHTML's risk accurately", () => {
    const md = readFileSync("phases/01-web-foundations/13-fetch-and-async/lesson.md", "utf8");
    expect(md).not.toContain("runs whatever it contains");
    expect(md).toMatch(/onerror/);
  });
});
