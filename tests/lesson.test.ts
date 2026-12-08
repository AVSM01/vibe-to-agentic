import { test, expect } from "vitest";
import { validateLesson, REQUIRED_SECTIONS } from "../scripts/lib/lesson.js";

const P = "phases/01-x/03-y/lesson.md";
const lesson = (sections = REQUIRED_SECTIONS as readonly string[], header = "**Type:** Build\n**Prerequisites:** none\n**Time:** ~45 minutes\n") =>
  `# HTML as meaning\n\n> Tags describe what content is.\n\n${header}\n` + sections.map((s) => `## ${s}\n\nText.\n`).join("\n");

test("complete lesson is valid", () => {
  expect(validateLesson(lesson(), P)).toEqual([]);
});
test("CRLF line endings are still valid", () => {
  expect(validateLesson(lesson().replace(/\n/g, "\r\n"), P)).toEqual([]);
});
test("missing section is named", () => {
  const out = validateLesson(lesson(REQUIRED_SECTIONS.filter((s) => s !== "Verify it")), P).join("\n");
  expect(out).toContain("Verify it");
});
test("sections out of order are rejected", () => {
  const s = [...REQUIRED_SECTIONS];
  const [b, sh] = [s.indexOf("Build it"), s.indexOf("Ship it")];
  [s[b], s[sh]] = [s[sh], s[b]];
  expect(validateLesson(lesson(s), P).join("\n")).toContain("out of order");
});
test("missing Time line is rejected", () => {
  expect(validateLesson(lesson(undefined, "**Type:** Build\n**Prerequisites:** none\n"), P).join("\n")).toContain("Time");
});
test("missing title is rejected", () => {
  expect(validateLesson(lesson().replace(/^# .*\n/, ""), P).join("\n")).toContain("title");
});
test("headings match case-insensitively", () => {
  expect(validateLesson(lesson().replace("## Build it", "## BUILD IT"), P)).toEqual([]);
});
