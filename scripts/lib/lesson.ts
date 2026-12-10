export const REQUIRED_SECTIONS = [
  "The problem", "The concept", "Build it", "Understand it", "Verify it", "Ship it", "Exercises",
] as const;
const HEADER_FIELDS = ["Type", "Prerequisites", "Time"] as const;

/** Validate a lesson.md. Returns errors prefixed with `path`; [] means valid. */
export function validateLesson(markdown: string, path: string): string[] {
  const errors: string[] = [];
  const err = (m: string) => errors.push(`${path}: ${m}`);
  const all = markdown.replace(/\r\n?/g, "\n").split("\n");
  let fenced = false;
  const lines = all.map((l) => {
    if (/^\s*(```|~~~)/.test(l)) { fenced = !fenced; return ""; }
    return fenced ? "" : l;
  });

  if (!lines.some((l) => /^# \S/.test(l))) err("missing a level-1 title (# Title)");
  for (const f of HEADER_FIELDS)
    if (!lines.some((l) => l.startsWith(`**${f}:**`))) err(`missing header line **${f}:**`);

  const headings = lines.filter((l) => l.startsWith("## ")).map((l) => l.slice(3).trim().toLowerCase());
  const positions = REQUIRED_SECTIONS.map((s) => headings.indexOf(s.toLowerCase()));
  REQUIRED_SECTIONS.forEach((s, i) => { if (positions[i] === -1) err(`missing section "## ${s}"`); });
  const found = positions.filter((p) => p !== -1);
  if (found.some((p, i) => i > 0 && p < found[i - 1]))
    err(`sections are out of order; expected: ${REQUIRED_SECTIONS.join(", ")}`);
  return errors;
}
