import { describe, it, expect } from "vitest";
import { readFileSync, existsSync } from "node:fs";

const file = "docs/outlines/phases-3-to-11.md";
const curriculum = JSON.parse(readFileSync("curriculum.json", "utf8"));
const ids = ["p03", "p04", "p05", "p06", "p07", "p08", "p09", "p10", "p11"];

describe("phase outlines", () => {
  it("exists", () => expect(existsSync(file)).toBe(true));
  const md = existsSync(file) ? readFileSync(file, "utf8") : "";
  for (const id of ids) {
    const unit = curriculum.units.find((u: { id: string }) => u.id === id);
    const start = md.indexOf(`## ${id}:`);
    const rest = md.slice(start + 1);
    const next = rest.search(/\n## /);
    const section = start < 0 ? "" : md.slice(start, next < 0 ? undefined : start + 1 + next);
    it(`${id} has a section that names every topic and what it ships`, () => {
      expect(start, `section ## ${id}:`).toBeGreaterThanOrEqual(0);
      for (const t of unit.topics) expect(section, `topic "${t}"`).toContain(t);
      expect(section).toContain(unit.ships);
    });
    it(`${id} lists proposed lessons and a write-time check`, () => {
      expect(section).toMatch(/\*\*Proposed lessons\*\*/);
      expect(section).toMatch(/\*\*Check before writing\*\*/);
    });
  }
});
