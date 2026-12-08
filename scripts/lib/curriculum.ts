export type Resource = { title: string; url: string };
export type Source = { kind: "aie" | "video"; ref: string; url: string };
export type Lesson = {
  id: string; title: string; outcome: string; ships: string; prereqs: string[]; minutes: number;
  resources: Resource[]; status: "written" | "planned" | "linked"; path?: string; source?: Source;
};
export type Unit = {
  id: string; kind: "phase" | "track"; number?: number; title: string; topics: string[];
  ships: string; starts: string; lessons: Lesson[];
};
export type Curriculum = { version: 1; referenceStack: "MERN + TypeScript"; units: Unit[] };

const STATUSES = ["written", "planned", "linked"];

/** Validate curriculum.json. `fileExists` takes a repo-relative path. Returns errors; [] means valid. */
export function validateCurriculum(c: unknown, fileExists: (p: string) => boolean): string[] {
  const errors: string[] = [];
  const err = (m: string) => errors.push(`curriculum.json: ${m}`);
  const cur = c as Curriculum;
  if (!cur || cur.version !== 1 || !Array.isArray(cur.units)) {
    err("must have version 1 and a units array");
    return errors;
  }
  const lessons = cur.units.flatMap((u) => (Array.isArray(u.lessons) ? u.lessons : []));
  const ids = new Set<string>();
  for (const l of lessons) {
    if (ids.has(l.id)) err(`duplicate lesson id ${l.id}`);
    ids.add(l.id);
  }
  const unitIds = new Set<string>();
  for (const u of cur.units) {
    if (unitIds.has(u.id)) err(`duplicate unit id ${u.id}`);
    unitIds.add(u.id);
    if (!u.title || !Array.isArray(u.topics) || !u.ships || !u.starts) err(`unit ${u.id}: needs title, topics, ships and starts`);
  }
  for (const l of lessons) {
    const at = `lesson ${l.id}`;
    if (!l.title || !l.outcome || !l.ships || !(l.minutes > 0)) err(`${at}: needs title, outcome, ships and minutes`);
    if (!STATUSES.includes(l.status)) err(`${at}: status must be written, planned or linked`);
    for (const p of l.prereqs ?? []) if (!ids.has(p)) err(`${at}: unknown prereq ${p}`);
    if (l.status === "written") {
      if (!l.path) err(`${at}: written lessons need a path`);
      else for (const f of ["lesson.md", "quiz.json"])
        if (!fileExists(`${l.path}/${f}`)) err(`${at}: missing ${l.path}/${f}`);
    }
    if (l.status === "linked" && (!l.source || !l.source.url || !l.source.ref)) err(`${at}: linked lessons need a source with ref and url`);
  }
  return errors;
}

/** Report lesson folders (repo-relative, like "phases/01-x/15-new") that no lesson in curriculum.json points to. */
export function findUnregisteredLessons(lessonDirs: string[], c: Curriculum): string[] {
  const registered = new Set(c.units.flatMap((u) => u.lessons ?? []).map((l) => l.path).filter(Boolean));
  return lessonDirs
    .filter((d) => !registered.has(d))
    .map((d) => `${d}: lesson folder is not registered in curriculum.json (add a lesson entry with this path)`);
}
