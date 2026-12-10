/** Absolute http(s) links in a markdown string, deduplicated, in order of appearance. */
export function extractLinks(markdown: string): string[] {
  const found = markdown.match(/https?:\/\/[^\s)<>\]"'`]+/g) ?? [];
  const cleaned = found.map((u) => u.replace(/[.,;:!?]+$/, ""));
  return [...new Set(cleaned.filter((u) => !isPlaceholder(u)))];
}

/** Template or example URLs that appear in lessons but are not real pages. */
function isPlaceholder(url: string): boolean {
  return /^https?:\/\/(www\.)?example\.(com|org|net)(\/|$)/.test(url)
    || /\/(OWNER|REPO|YOUR[-_A-Z]*)(\/|$)/.test(url)
    || /\/main\/$/.test(url)
    || url.includes("(");
}

/** Check each URL with `fetcher` (returns an HTTP status). Returns one error per broken URL. */
export async function checkLinks(urls: string[], fetcher: (u: string) => Promise<number>): Promise<string[]> {
  const results = await Promise.all(urls.map(async (u) => {
    try {
      const status = await fetcher(u);
      return status >= 400 ? `${u}: HTTP ${status}` : null;
    } catch (e) {
      return `${u}: ${(e as Error).message}`;
    }
  }));
  return results.filter((r): r is string => r !== null);
}
