import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { validateQuiz } from "./lib/quiz.js";
import { validateLesson } from "./lib/lesson.js";
import { validateCurriculum, type Curriculum } from "./lib/curriculum.js";
import { validateSkill } from "./lib/skill.js";

const root = process.cwd();
const errors: string[] = [];
let curriculum: Curriculum;
try {
  curriculum = JSON.parse(readFileSync(join(root, "curriculum.json"), "utf8"));
} catch (e) {
  console.error(`curriculum.json: cannot read or parse (${(e as Error).message})`);
  process.exit(1);
}
errors.push(...validateCurriculum(curriculum, (p) => existsSync(join(root, p))));

for (const l of curriculum.units.flatMap((u) => u.lessons ?? [])) {
  if (l.status !== "written" || !l.path) continue;
  const md = join(l.path, "lesson.md"), quiz = join(l.path, "quiz.json");
  if (existsSync(join(root, md))) errors.push(...validateLesson(readFileSync(join(root, md), "utf8"), md));
  if (existsSync(join(root, quiz))) {
    try { errors.push(...validateQuiz(JSON.parse(readFileSync(join(root, quiz), "utf8")), quiz)); }
    catch (e) { errors.push(`${quiz}: not valid JSON (${(e as Error).message})`); }
  }
}

const skillsDir = join(root, "skills");
if (existsSync(skillsDir))
  for (const d of readdirSync(skillsDir, { withFileTypes: true }).filter((d) => d.isDirectory())) {
    const p = join("skills", d.name, "SKILL.md");
    if (!existsSync(join(root, p))) errors.push(`${p}: missing`);
    else errors.push(...validateSkill(readFileSync(join(root, p), "utf8"), d.name, p));
  }

for (const e of errors) console.error(e);
console.log(`${errors.length} errors`);
process.exit(errors.length ? 1 : 0);
