import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { extractLinks, checkLinks } from "./lib/links.js";

const files: string[] = [];
const walk = (d: string) => {
  for (const n of readdirSync(d)) {
    if (n === "node_modules" || n.startsWith(".")) continue;
    const p = join(d, n);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".md") || p.endsWith("curriculum.json")) files.push(p);
  }
};
walk(".");
const urls = [...new Set(files.flatMap((f) => extractLinks(readFileSync(f, "utf8"))))];
const fetcher = async (u: string) => {
  const opts = { redirect: "follow" as const, signal: AbortSignal.timeout(15000), headers: { "user-agent": "vibe-to-agentic-link-check" } };
  const r = await fetch(u, { ...opts, method: "HEAD" });
  return r.status === 405 || r.status === 403 ? (await fetch(u, { ...opts, method: "GET" })).status : r.status;
};
const errors = await checkLinks(urls, fetcher);
for (const e of errors) console.error(e);
console.log(`${urls.length} links checked, ${errors.length} broken`);
process.exit(errors.length ? 1 : 0);
