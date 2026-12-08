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
