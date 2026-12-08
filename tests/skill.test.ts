import { test, expect } from "vitest";
import { validateSkill } from "../scripts/lib/skill.js";

const P = "skills/vta-learn/SKILL.md";
const md = (name = "vta-learn", description = "Teaches one lesson per session.") =>
  `---\nname: ${name}\ndescription: ${JSON.stringify(description)}\n---\n\n# Body\n`;

test("valid skill has no errors", () => {
  expect(validateSkill(md(), "vta-learn", P)).toEqual([]);
});
test("name must match folder", () => {
  expect(validateSkill(md("vta-teach"), "vta-learn", P).join("\n")).toContain("must match folder");
});
test("reserved word in name is rejected", () => {
  expect(validateSkill(md("claude-learn"), "claude-learn", P).join("\n")).toContain("reserved word");
});
test("angle brackets in description are rejected", () => {
  expect(validateSkill(md("vta-learn", "Use vta-check <phase>"), "vta-learn", P).join("\n")).toContain("angle brackets");
});
test("description over 1024 chars is rejected", () => {
  expect(validateSkill(md("vta-learn", "x".repeat(1025)), "vta-learn", P).join("\n")).toContain("1024");
});
test("invalid YAML is rejected", () => {
  expect(validateSkill("---\nname: [oops\n---\n", "vta-learn", P).join("\n")).toContain("frontmatter");
});
test("missing fences are rejected", () => {
  expect(validateSkill("name: vta-learn\n", "vta-learn", P).join("\n")).toContain("frontmatter");
});
test("CRLF frontmatter is accepted", () => {
  expect(validateSkill(md().replace(/\n/g, "\r\n"), "vta-learn", P)).toEqual([]);
});
