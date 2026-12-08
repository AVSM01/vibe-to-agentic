/** Absolute http(s) links in a markdown string, deduplicated, in order of appearance. */
export function extractLinks(markdown: string): string[] {
  const found = markdown.match(/https?:\/\/[^\s)<>\]"'`]+/g) ?? [];
  return [...new Set(found.map((u) => u.replace(/[.,;:!?]+$/, "")))];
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
