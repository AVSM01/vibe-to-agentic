import { parse } from "yaml";

/** Validate a SKILL.md against claude.ai's upload rules. Returns errors prefixed with `path`; [] means valid. */
export function validateSkill(skillMd: string, folderName: string, path: string): string[] {
  const errors: string[] = [];
  const err = (m: string) => errors.push(`${path}: ${m}`);
  const m = skillMd.replace(/\r\n?/g, "\n").match(/^---\n([\s\S]*?)\n---(\n|$)/);
  if (!m) return [`${path}: missing frontmatter between --- fences`];
  let fm: Record<string, unknown>;
  try {
    fm = parse(m[1]) ?? {};
  } catch (e) {
    return [`${path}: frontmatter is not valid YAML (${(e as Error).message.split("\n")[0]})`];
  }
  const name = fm.name, description = fm.description;
  if (typeof name !== "string" || !name) err("frontmatter needs a name");
  else {
    if (name !== folderName) err(`name "${name}" must match folder "${folderName}"`);
    if (!/^[a-z0-9-]{1,64}$/.test(name)) err(`name "${name}" must be lowercase letters, numbers and hyphens, at most 64 characters`);
    if (/claude|anthropic/i.test(name)) err(`name "${name}" contains a reserved word (claude, anthropic)`);
  }
  if (typeof description !== "string" || !description.trim()) err("frontmatter needs a description");
  else {
    if (/[<>]/.test(description)) err("description must not contain angle brackets < or >");
    if (description.length > 1024) err(`description is ${description.length} characters; the limit is 1024`);
  }
  return errors;
}
