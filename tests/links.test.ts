import { test, expect } from "vitest";
import { extractLinks, checkLinks } from "../scripts/lib/links.js";

test("extracts markdown and bare https links, skips relative ones", () => {
  const md = "See [MDN](https://developer.mozilla.org/x) and https://web.dev/learn.\nAlso [next](../02-y/lesson.md) and [top](#top).";
  expect(extractLinks(md)).toEqual(["https://developer.mozilla.org/x", "https://web.dev/learn"]);
});
test("deduplicates links", () => {
  expect(extractLinks("https://a.dev/x https://a.dev/x")).toEqual(["https://a.dev/x"]);
});
test("a 404 is reported by url", async () => {
  const out = await checkLinks(["https://ok.dev", "https://gone.dev"], async (u) => (u.includes("gone") ? 404 : 200));
  expect(out).toEqual([expect.stringContaining("https://gone.dev")]);
});
test("a thrown fetch error is reported", async () => {
  const out = await checkLinks(["https://down.dev"], async () => { throw new Error("ECONNREFUSED"); });
  expect(out[0]).toContain("https://down.dev");
});

test("skips placeholder and template links that are not real pages", () => {
  const md = [
    "https://example.com/lessons",
    "https://api.github.com/repos/OWNER/REPO/commits?per_page=5",
    "https://raw.githubusercontent.com/AVSM01/vibe-to-agentic/main/",
    "https://raw.githubusercontent.com/x/y/main/(source.ref)/docs/en.md",
    "https://web.dev/learn",
  ].join("\n");
  expect(extractLinks(md)).toEqual(["https://web.dev/learn"]);
});
