# Vibe to Agentic Foundation: implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task by task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the public `vibe-to-agentic` repo with:
- the course map
- the Phase 0 and Phase 1 lessons and their quizzes
- the four `vta-` tutor skills
- the licences, contributing guide and automatic checks

…so the author can run `vta-start` tonight and anyone can `npx skills add` it.

**Architecture:**
- **Content is plain files:** `curriculum.json`, plus `lesson.md` and `quiz.json` for each lesson.
- **The skills are markdown instructions** that read those files, from a local clone or from raw.githubusercontent.com.
- **One TypeScript checker** (`npm run check`) validates the curriculum, lessons, quizzes and skills. CI runs it on every push. The website is not part of this plan.

**Tech stack:**
- Node 20+ and TypeScript, run with `tsx`
- Vitest for tests
- `yaml` for parsing skill frontmatter
- GitHub Actions for CI

**Spec:** `docs/superpowers/specs/2026-12-08-vibe-to-agentic-design.md`

## Global Constraints

- **Repo name and owner:** `vibe-to-agentic`, owned by `AVSM01`. Install line: `npx skills add AVSM01/vibe-to-agentic`.
- **Skill names** are `vta-start`, `vta-learn`, `vta-check` and `vta-review`. A skill name must not contain "claude" or "anthropic" and must match its folder name.
- **Skill descriptions** must be 1024 characters or fewer and contain no `<` or `>`.
- **Progress file:** `VTA-LEARNING.md` in the learner's project folder. Its sections, in order: Mission, Stack, Placement, Path, Progress log, Review queue.
- **Quiz schema** (AIE's):
  - `{"questions":[{stage, question, options[4], correct, explanation}]}`
  - exactly 6 questions: 1 `pre`, 3 `check`, 2 `post`
  - `correct` is a 0-based index
- **Lesson sections,** in this order:
  - `## The problem`
  - `## The concept`
  - `## Build it`
  - `## Understand it`
  - `## Verify it`
  - `## Ship it`
  - `## Exercises`

  Each lesson opens with a header block: `**Type:**`, `**Prerequisites:**`, `**Time:**`.
- **Reference stack:** MERN in TypeScript. The "build it" steps target the platform itself (Phases 0–3: the site) and tell the learner to adapt them to their own business.
- **Licences:** PolyForm Noncommercial 1.0.0 (`LICENSE`) for code, CC BY-NC 4.0 (`LICENSE-CONTENT`) for lessons.
- **Framing:** "a course I'm taking in public, with an AI tutor". Never written as expert teaching.
- **Copying:** no lesson text copied from other courses. No other skills vendored into the repo.

## Review Focus

1. **A quiz with a `correct` index out of range, or not exactly 4 options.** The checker must reject it with the file path. *(Task 2 test.)*
2. **A lesson saved with Windows CRLF line endings.** Headings must still be detected, because the author writes on Windows. *(Task 3 test.)*
3. **A skill whose description has `<`, `>`, or is over 1024 characters.** claude.ai rejects the upload, so the checker must reject it first. *(Task 5 test.)*
4. **Running `vta-start` when `VTA-LEARNING.md` already exists.** It must offer resume / re-place / start over, and never overwrite the file silently. *(Task 9 contract test.)*
5. **A learner in a claude.ai chat with no working folder.** `vta-learn` must say the progress can't be saved there and suggest an agent with a folder. *(Task 10 contract test.)*

---

### Task 1: Repo scaffold, licences and test runner

**Files:**
- Create: `package.json`, `tsconfig.json`, `vitest.config.ts`, `.gitignore`, `.gitattributes`, `LICENSE`, `LICENSE-CONTENT`, `CONTRIBUTING.md`
- Test: `tests/smoke.test.ts`

**Interfaces:**
- Produces: the npm scripts `test` (vitest run), `check` (tsx scripts/check.ts) and `check:links` (tsx scripts/check-links.ts).

- [ ] **Step 1:** Run `git init` in `/home/claude/vibe-to-agentic`. The `docs/` folder already exists.
- [ ] **Step 2:** Write `tests/smoke.test.ts`, which asserts `1 + 1 === 2`.
- [ ] **Step 3:** Create `package.json`:
  - `"type": "module"`
  - devDependencies: `typescript`, `tsx`, `vitest`, `yaml`
  - the three scripts above
- [ ] **Step 4:** Create the other files:
  - `.gitattributes`: `* text=auto eol=lf`.
  - `LICENSE`: PolyForm Noncommercial 1.0.0, "AVSM01".
  - `LICENSE-CONTENT`: CC BY-NC 4.0 notice that covers `phases/` and `tracks/`.
  - `CONTRIBUTING.md`: lesson format, quiz rules, run `npm run check`, open an issue for feedback, no copied text.
- [ ] **Step 5:** Run `npm install && npm test`. Expected: 1 passed.
- [ ] **Step 6:** Commit: `chore: scaffold repo, licences, test runner`.

### Task 2: Quiz validator

**Files:**
- Create: `scripts/lib/quiz.ts`
- Test: `tests/quiz.test.ts`

**Interfaces:**
- Produces: `validateQuiz(data: unknown, path: string): string[]`. It returns error messages, each prefixed with `path`; an empty array means valid.

- [ ] **Step 1:** Write the tests:
  - A valid 6-question quiz (1 pre, 3 check, 2 post) → `[]`.
  - 5 questions → an error containing "exactly 6".
  - 2 `pre` questions → an error containing "1 pre, 3 check, 2 post".
  - A question with 3 options → an error containing "4 options".
  - `correct: 4` → an error containing "correct" and the path.
  - An empty `explanation` → an error containing "explanation".
- [ ] **Step 2:** Run `npx vitest run tests/quiz.test.ts`. Expected: FAIL, because `validateQuiz` is not defined.
- [ ] **Step 3:** Implement `validateQuiz` with hand-written checks. Don't add a schema library.
- [ ] **Step 4:** Run it again. Expected: all pass.
- [ ] **Step 5:** Commit: `feat: quiz validator`.

### Task 3: Lesson validator

**Files:**
- Create: `scripts/lib/lesson.ts`
- Test: `tests/lesson.test.ts`

**Interfaces:**
- Produces: `validateLesson(markdown: string, path: string): string[]` and `REQUIRED_SECTIONS: readonly string[]`. The sections are the seven headings from Global Constraints.

- [ ] **Step 1:** Write the tests:
  - A complete lesson → `[]`.
  - The same lesson with `\r\n` line endings → `[]`.
  - "## Verify it" removed → an error naming "Verify it".
  - "Ship it" placed before "Build it" → an error containing "out of order".
  - No `**Time:**` line → an error containing "Time".
  - No level-1 title → an error containing "title".
- [ ] **Step 2:** Run the tests. Expected: FAIL.
- [ ] **Step 3:** Implement. Normalize `\r\n` to `\n` first. Compare headings case-insensitively.
- [ ] **Step 4:** Run the tests. Expected: all pass.
- [ ] **Step 5:** Commit: `feat: lesson validator`.

### Task 4: Curriculum map and validator

**Files:**
- Create: `curriculum.json`, `scripts/lib/curriculum.ts`
- Test: `tests/curriculum.test.ts`

**Interfaces:**
- Produces these types:
  ```ts
  type Lesson = { id: string; title: string; outcome: string; ships: string; prereqs: string[]; minutes: number; resources: { title: string; url: string }[]; status: "written" | "planned" | "linked"; path?: string; source?: { kind: "aie" | "video"; ref: string; url: string } };
  type Unit = { id: string; kind: "phase" | "track"; number?: number; title: string; topics: string[]; ships: string; starts: string; lessons: Lesson[] };
  type Curriculum = { version: 1; referenceStack: "MERN + TypeScript"; units: Unit[] };
  ```
- Produces `validateCurriculum(c: unknown, fileExists: (p: string) => boolean): string[]`.
- Lesson ids look like `p01-l03`. `path` looks like `phases/01-web-foundations/03-html-as-meaning`.

- [ ] **Step 1:** Write the tests:
  - The real `curriculum.json` with a `fileExists` that always returns true → `[]`.
  - A duplicate lesson id → an error containing "duplicate".
  - A prerequisite pointing to an unknown id → an error containing "unknown prereq".
  - A `written` lesson whose `lesson.md` is missing → an error naming the path.
  - A `linked` lesson without `source` → an error containing "source". A `linked` lesson with a source needs no local files.
  - The `track-2-ai` unit has at least 25 `linked` lessons, and their ids are in route order: `t2-s01`, `t2-s02`, ...
  - The real file has 12 phase units (0–11). It has these track units: `python`, `track-2-ai`, `system-design`, `devops`, `product-gtm`, `fde`, `build-in-public`, `specialization`, `career`, `stack-electives`.
  - Units p00 and p01 have 4 and 14 lessons, all `written`.
- [ ] **Step 2:** Run the tests. Expected: FAIL.
- [ ] **Step 3:** Write `curriculum.json` from the spec's tables:
  - For every unit, copy title, topics, ships and starts from the spec.
  - Phase 0 and Phase 1 lessons use the spec's titles.
  - Later units have `lessons: []` and their topics listed.
  - `track-2-ai` holds the month-by-month route from the spec. AIE sessions point to `rohitg00/ai-engineering-from-scratch` paths, e.g. `phases/03-deep-learning-core/03-backpropagation`. Video sessions point to the Zero to Hero playlist entries.
  - Phase topics include every addition from spec v3.1.
- [ ] **Step 4:** Implement `validateCurriculum`.
- [ ] **Step 5:** Run the tests. Expected: all pass.
- [ ] **Step 6:** Commit: `feat: curriculum map and validator`.

### Task 5: Skill validator

**Files:**
- Create: `scripts/lib/skill.ts`
- Test: `tests/skill.test.ts`

**Interfaces:**
- Produces: `validateSkill(skillMd: string, folderName: string, path: string): string[]`.

- [ ] **Step 1:** Write the tests:
  - Valid frontmatter → `[]`.
  - A name different from the folder → "must match folder".
  - A name containing "claude" → "reserved word".
  - A description containing `<topic>` → "angle brackets".
  - A description of 1025 characters → "1024".
  - Invalid YAML → "frontmatter".
  - Missing `---` fences → "frontmatter".
- [ ] **Step 2:** Run the tests. Expected: FAIL.
- [ ] **Step 3:** Implement it, parsing the frontmatter with `yaml`.
- [ ] **Step 4:** Run the tests. Expected: all pass.
- [ ] **Step 5:** Commit: `feat: skill validator`.

### Task 6: Check CLIs and CI

**Files:**
- Create: `scripts/check.ts`, `scripts/check-links.ts`, `scripts/lib/links.ts`, `.github/workflows/check.yml`
- Test: `tests/links.test.ts`

**Interfaces:**
- Consumes: `validateQuiz`, `validateLesson`, `validateCurriculum`, `validateSkill`.
- Produces: `extractLinks(markdown: string): string[]` and `checkLinks(urls: string[], fetcher: (u: string) => Promise<number>): Promise<string[]>`. A status of 400 or above, or a thrown error, counts as a failure.

- [ ] **Step 1:** Write the tests:
  - `extractLinks` finds markdown links and bare https URLs, and skips relative links.
  - `checkLinks` with a fake fetcher that returns 404 for one URL → one error naming it.
- [ ] **Step 2:** Run the tests. Expected: FAIL.
- [ ] **Step 3:** Implement the libraries and both CLIs.
  - `check.ts` walks `curriculum.json`, validates every `written` lesson's `lesson.md` and `quiz.json`, and validates every `skills/*/SKILL.md`.
  - It prints every error and exits with code 1 if there are any.
- [ ] **Step 4:** Add the CI workflow: on push and pull request, run `npm ci && npm test && npm run check`, then `npm run check:links` with `continue-on-error: true`.
- [ ] **Step 5:** Run `npm test`. Expected: all pass. Run `npm run check`. Expected: it fails, listing the missing Phase 0 and 1 lessons, which is the next work.
- [ ] **Step 6:** Commit: `feat: check CLIs and CI`.

### Task 7: Phase 0 lessons (4)

**Files:**
- Create: `phases/00-mindset-and-setup/0{1..4}-*/lesson.md` and `quiz.json`

- [ ] **Step 1:** Write the four lessons in the Global Constraints format. The titles come from the spec's Phase 0 list.
  - Lesson 3 ships the `vibe-to-agentic` GitHub repo.
  - Lesson 4 ships the learner's first spec and the Day 1 post.
  - Each "build it" step says how to adapt it to the learner's own business.
- [ ] **Step 2:** Run `npm run check`. Expected: no errors for p00. Phase 1 errors remain.
- [ ] **Step 3:** Commit: `content: phase 0 lessons`.

### Task 8: Phase 1 lessons (14)

**Files:**
- Create: `phases/01-web-foundations/{01..14}-*/lesson.md` and `quiz.json`

- [ ] **Step 1:** Write lessons 1–7, from "How a computer runs code" to "Responsive, mobile-first design".
- [ ] **Step 2:** Run `npm run check`. Expected: no errors for p01-l01 to p01-l07.
- [ ] **Step 3:** Write lessons 8–14.
  - Lesson 12, "From JavaScript to TypeScript", sets up TS for site v1.
  - Lesson 13 loads `lesson.md` files into the page with fetch.
  - Lesson 14 ships site v1 to Vercel.
- [ ] **Step 4:** Run `npm run check`. Expected: `0 errors`.
- [ ] **Step 5:** Commit: `content: phase 1 lessons`.

### Task 9: `vta-start` skill

**Files:**
- Create: `skills/vta-start/SKILL.md`
- Test: `tests/skill-contracts.test.ts`

**Interfaces:**
- Consumes: `curriculum.json` and the `VTA-LEARNING.md` section order from Global Constraints.

- [ ] **Step 1:** Write contract tests. They read the SKILL.md text and assert that it contains:
  - "VTA-LEARNING.md"
  - each of the six section names
  - "Resume", "Re-run placement" and "Start over"
  - the word "overwrite" in a "never" sentence
  - "business"
  - "stack"
- [ ] **Step 2:** Run the tests. Expected: FAIL, because the file is missing.
- [ ] **Step 3:** Write the skill, mirroring AIE's `start-learning`:
  - Ask four questions: why, hours per week, stack (default MERN + TypeScript), and which business and industry.
  - Placement: a 6-question quiz, or the learner chooses a phase.
  - Track selection.
  - Write `VTA-LEARNING.md` with the six sections.
  - Hand off to `vta-learn`.
  - Use the host invocation rules: `/vta-learn` in Claude Code, natural language elsewhere.
- [ ] **Step 4:** Run `npm test && npm run check`. Expected: all pass, 0 errors.
- [ ] **Step 5:** Commit: `feat: vta-start skill`.

### Task 10: `vta-learn` skill

**Files:**
- Create: `skills/vta-learn/SKILL.md`
- Modify: `tests/skill-contracts.test.ts`

- [ ] **Step 1:** Add contract assertions. The text must contain:
  - "one lesson"
  - "raw.githubusercontent.com/AVSM01/vibe-to-agentic/main"
  - "pre", "check" and "post"
  - "Progress log"
  - "Review queue"
  - "adapt"
  - "Track 2"
  - "ai-engineering-from-scratch"
  - "linked"
  - "stop researching"
  - a sentence saying that without a working folder the progress can't be saved
- [ ] **Step 2:** Run the tests. Expected: FAIL.
- [ ] **Step 3:** Write the skill:
  - Read `VTA-LEARNING.md` and pick the next `Do` lesson, putting review-queue items first.
  - Teach section by section, with the quiz at its stages.
  - Adapt "build it" to the learner's stack and business.
  - Log a row in the progress log, and add the lesson to the review queue if the post-score is below 2/2.
  - Teach `linked` sessions: fetch the AIE lesson's `docs/en.md` and `quiz.json` from raw.githubusercontent.com/rohitg00/ai-engineering-from-scratch/main, or give the video with 3 checkpoint questions. Log them in the same progress log.
  - When the learner asks for more resources without shipping, say plainly: stop researching, build.
- [ ] **Step 4:** Run `npm test && npm run check`. Expected: pass.
- [ ] **Step 5:** Commit: `feat: vta-learn skill`.

### Task 11: `vta-check` and `vta-review` skills

**Files:**
- Create: `skills/vta-check/SKILL.md`, `skills/vta-review/SKILL.md`
- Modify: `tests/skill-contracts.test.ts`

- [ ] **Step 1:** Add contract assertions:
  - `vta-check` mentions "phase", "track", "10 questions" and "Review queue".
  - `vta-review` mentions "week", "grade", "one thing to fix", "next week" and "VTA-LEARNING.md".
- [ ] **Step 2:** Run the tests. Expected: FAIL.
- [ ] **Step 3:** Write both skills:
  - `vta-check` gives a 10-question quiz built from a unit's lesson quizzes and the lesson text, then adds weak lessons to the review queue.
  - `vta-review` grades the week honestly against the planned pace, names one fix, writes next week's plan, and suggests one build-in-public post.
- [ ] **Step 4:** Run `npm test && npm run check`. Expected: pass.
- [ ] **Step 5:** Commit: `feat: vta-check and vta-review skills`.

### Task 12: README, templates, reference menus and install verification

**Files:**
- Create: `README.md`, `templates/prd.md`, `reference/saas-stack.md`, `reference/mobile-android.md`, `reference/mobile-ios.md`, `reference/rust.md`

- [ ] **Step 1:** Write the README:
  - the framing line
  - who it's for
  - the install line
  - the four skills
  - the phase table
  - the track table
  - the reference stack and "any business" note
  - links to AIE and Zero to Hero
  - the licences
  - how to contribute
- [ ] **Step 2:** Write `templates/prd.md` (problem, users, "should this app exist?", scope, data model, flows, edge cases, success criteria, out of scope). Write the four reference menus from the author's notes, re-pointed to MERN + TS as the reference pick for each category.
- [ ] **Step 3:** Run `npm test && npm run check`. Expected: all pass, 0 errors.
- [ ] **Step 4:** In an empty temp folder, run `npx skills add /home/claude/vibe-to-agentic -l`. Expected: it lists the 4 `vta-` skills.
- [ ] **Step 5:** Commit: `docs: README, templates, reference menus`.
- [ ] **Step 6:** Package each skill as a zip for claude.ai upload. Copy the repo to `C:\Users\CTPLDC088\claude-skills\vibe-to-agentic\`, then hand the GitHub push to the author:
  - `gh repo create AVSM01/vibe-to-agentic --public --source . --push`
