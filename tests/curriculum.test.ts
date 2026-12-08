import { describe, it, test, expect } from "vitest";
import { readFileSync } from "node:fs";
import { validateCurriculum, type Curriculum } from "../scripts/lib/curriculum.js";

const real = (): Curriculum => JSON.parse(readFileSync("curriculum.json", "utf8"));
const yes = () => true;
const units = (c: Curriculum, kind: string) => c.units.filter((u) => u.kind === kind);

test("real curriculum is valid when files exist", () => {
  expect(validateCurriculum(real(), yes)).toEqual([]);
});
test("duplicate lesson id is rejected", () => {
  const c = real(); c.units[1].lessons[1].id = c.units[1].lessons[0].id;
  expect(validateCurriculum(c, yes).join("\n")).toContain("duplicate");
});
test("unknown prereq is rejected", () => {
  const c = real(); c.units[1].lessons[2].prereqs = ["p99-l01"];
  expect(validateCurriculum(c, yes).join("\n")).toContain("unknown prereq");
});
test("written lesson with missing lesson.md names the path", () => {
  const c = real(); const l = c.units[0].lessons[0];
  const out = validateCurriculum(c, (p) => !p.endsWith(`${l.path}/lesson.md`)).join("\n");
  expect(out).toContain(`${l.path}/lesson.md`);
});
test("linked lesson without source is rejected", () => {
  const c = real(); const t2 = c.units.find((u) => u.id === "track-2-ai")!;
  delete t2.lessons[0].source;
  expect(validateCurriculum(c, () => false).join("\n")).toContain("source");
});
test("linked lessons need no local files", () => {
  const c = real();
  const out = validateCurriculum(c, (p) => !p.startsWith("tracks/"));
  expect(out).toEqual([]);
});
test("12 phases and the expected tracks", () => {
  const c = real();
  expect(units(c, "phase").map((u) => u.number)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
  expect(units(c, "track").map((u) => u.id)).toEqual([
    "python", "track-2-ai", "system-design", "devops", "product-gtm", "fde",
    "build-in-public", "specialization", "career", "stack-electives",
  ]);
});
test("phases 0 and 1 have 4 and 14 written lessons", () => {
  const [p0, p1] = units(real(), "phase");
  expect(p0.lessons.length).toBe(4);
  expect(p1.lessons.length).toBe(14);
  expect([...p0.lessons, ...p1.lessons].every((l) => l.status === "written")).toBe(true);
});
test("track 2 is an ordered route of at least 25 linked sessions", () => {
  const t2 = real().units.find((u) => u.id === "track-2-ai")!;
  expect(t2.lessons.length).toBeGreaterThanOrEqual(25);
  expect(t2.lessons.every((l) => l.status === "linked")).toBe(true);
  t2.lessons.forEach((l, i) => expect(l.id).toBe(`t2-s${String(i + 1).padStart(2, "0")}`));
});

import { findUnregisteredLessons } from "../scripts/lib/curriculum.js";
describe("findUnregisteredLessons", () => {
  const cur = { version: 1, referenceStack: "MERN + TypeScript", units: [{ id: "p01", kind: "phase", title: "t", topics: [], ships: "s", starts: "w", lessons: [
    { id: "p01-l01", title: "a", outcome: "o", ships: "s", prereqs: [], minutes: 1, resources: [], status: "written", path: "phases/01-x/01-a" },
  ] }] } as any;
  it("reports a lesson folder that curriculum.json doesn't list", () => {
    const errs = findUnregisteredLessons(["phases/01-x/01-a", "phases/01-x/15-new"], cur);
    expect(errs).toHaveLength(1);
    expect(errs[0]).toContain("phases/01-x/15-new");
    expect(errs[0]).toContain("curriculum.json");
  });
  it("accepts folders that are all registered", () => {
    expect(findUnregisteredLessons(["phases/01-x/01-a"], cur)).toEqual([]);
  });
});
