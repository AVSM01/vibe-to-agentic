import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { validateExplainer, lessonLinksExplainer } from "./lib/explainer.js";
import { validateQuiz, checkAnswerBalance, checkLengthBias } from "./lib/quiz.js";
import { validateLesson } from "./lib/lesson.js";
import { validateCurriculum, findUnregisteredLessons, type Curriculum } from "./lib/curriculum.js";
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
if (!curriculum || !Array.isArray(curriculum.units)) {
  for (const e of errors) console.error(e);
  console.error(`${errors.length} errors`);
  process.exit(1);
}

const corrects: number[] = [];
const allQuestions: { options: string[]; correct: number }[] = [];
for (const l of curriculum.units.flatMap((u) => u.lessons ?? [])) {
  if (!l.path) continue;
  const md = join(l.path, "lesson.md"), quiz = join(l.path, "quiz.json");
  if (existsSync(join(root, md))) {
    const text = readFileSync(join(root, md), "utf8");
    errors.push(...validateLesson(text, md));
    if (!lessonLinksExplainer(text)) errors.push(`${md}: must link its explainer: [explainer](explainer.html)`);
  }
  const explainer = join(l.path, "explainer.html");
  if (!existsSync(join(root, explainer))) errors.push(`curriculum.json: lesson ${l.id}: missing ${explainer}`);
  else errors.push(...validateExplainer(readFileSync(join(root, explainer), "utf8"), explainer));
  if (existsSync(join(root, quiz))) {
    try {
      const data = JSON.parse(readFileSync(join(root, quiz), "utf8"));
      errors.push(...validateQuiz(data, quiz));
      for (const q of data.questions ?? []) if (typeof q.correct === "number") {
        corrects.push(q.correct);
        if (Array.isArray(q.options) && q.options.every((o: unknown) => typeof o === "string")) allQuestions.push({ options: q.options, correct: q.correct });
      }
    } catch (e) { errors.push(`${quiz}: not valid JSON (${(e as Error).message})`); }
  }
}
errors.push(...checkAnswerBalance(corrects));
errors.push(...checkLengthBias(allQuestions));

const lessonDirs: string[] = [];
for (const top of ["phases", "tracks"]) {
  if (!existsSync(join(root, top))) continue;
  for (const unit of readdirSync(join(root, top), { withFileTypes: true }).filter((d) => d.isDirectory()))
    for (const lesson of readdirSync(join(root, top, unit.name), { withFileTypes: true }).filter((d) => d.isDirectory()))
      lessonDirs.push(`${top}/${unit.name}/${lesson.name}`);
}
errors.push(...findUnregisteredLessons(lessonDirs, curriculum));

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
