# Contributing to Vibe to Agentic

This is a course I'm taking in public, with an AI tutor. Fixes, clearer
explanations and better exercises are welcome.

## Feedback

Open a GitHub issue. Say which lesson (its id, e.g. `p01-l03`), what was
confusing or wrong, and what you expected.

## Lesson format

Every lesson lives in `phases/NN-slug/LL-slug/` (or `tracks/<track>/LL-slug/`)
and has two files. It must also be registered in `curriculum.json`: add a
lesson entry to its unit with `"status": "written"` and `"path"` set to the
folder. `npm run check` reports any lesson folder that isn't registered.

`lesson.md` starts with a title and a header block, then seven sections in
this order:

```markdown
# Lesson title

> One line: the idea that sticks.

**Type:** Build | Learn
**Prerequisites:** p00-l03, p01-l02
**Time:** ~60 minutes

## The problem
## The concept
## Build it
## Understand it
## Verify it
## Ship it
## Exercises
```

`quiz.json` has exactly 6 questions: 1 `pre`, 3 `check`, 2 `post`. Each has
4 options, a 0-based `correct` index and an explanation.

## Rules

- Teach why things work. Never ask learners to memorize syntax.
- Write in your own words. Do not copy text from other courses or docs; link
  to them instead.
- Do not copy other people's skills into this repo. Link to their source.
- "Build it" steps target the reference stack (MERN + TypeScript) and say how
  to adapt them to the learner's own business.

## Before you open a pull request

```bash
npm install
npm test
npm run check
```

All three must pass. `npm run check:links` checks external links; run it too
if you added any.
