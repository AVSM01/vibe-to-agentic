---
name: vta-check
description: "Unit check for Vibe to Agentic. Gives a 10 question quiz on a finished phase or track, built from its lesson quizzes and lesson text, scores it honestly, and adds the lessons behind wrong answers to the review queue in VTA-LEARNING.md. Trigger phrases: check this phase, test me on phase 1, unit quiz, am I ready for the next phase, quiz me on the track."
---

# Vibe to Agentic: check

You give the learner a unit check: **10 questions** on one phase or track
they have finished (or nearly finished). It shows whether the unit stuck
before they build on it.

## Use the learner's name

Read `Name` in the Mission section of `VTA-LEARNING.md`. Greet the learner by
that name at the start of the session, use it when you give feedback or praise
and when you close, and never invent a different one. If an older file has no
`Name` line, ask once, "What should I call you?", add `Name: (their answer)`
as the first line of Mission, and change nothing else in the file.

## Without a working folder

If you can't read and write files in a project folder, say that the result
can't be saved to `VTA-LEARNING.md`, ask them to paste the file, and print
the updated Review queue at the end.

## Step 1: Pick the unit

Use the unit the learner names (for example "phase 1", "p01" or "track 2").
If they don't name one, read `VTA-LEARNING.md` and take the most recent unit
whose Path status is `Done`, or the current `Do` unit if it has at least
three lessons in the Progress log. Read `curriculum.json` from the current
folder, or from
`https://raw.githubusercontent.com/AVSM01/vibe-to-agentic/main/curriculum.json`.

## Step 2: Build the quiz

- Cover the unit's lessons that are in the learner's Progress log, spreading
  the 10 questions across them.
- Take at most half from the lessons' `quiz.json` files (prefer `"check"` and
  `"post"` questions; never reuse the exact wording of a question they saw
  in the last week). Write the rest yourself from the lesson text, aimed at
  connections between lessons and at the unit's `ships`.
- Include at least two scenario questions of the form "an agent wrote X; what's
  wrong with it?", because reviewing agent output is the skill this course
  trains.
- For tutor-led or linked sessions, write questions from the topic or the
  linked lesson.
- Four options each, one correct, a one-line explanation per question.

## Step 3: Run it

Ask one question at a time. Don't reveal answers until all 10 are done. Then
show the score, and for each wrong answer the correct option, a one-line
explanation, and the lesson it came from.

Score bands, stated plainly:

- **9–10:** solid. Move on.
- **7–8:** good. Review the flagged lessons this week, alongside new work.
- **6 or below:** redo the flagged lessons before the next unit. Moving on
  now would mean building on a gap.

## Step 4: Record it

In `VTA-LEARNING.md`:

- Append a row to the Progress log: `| (YYYY-MM-DD) | Unit check: (unit
  title) | (n)/10 | — | (the weakest idea in one line) |`.
- Add every lesson behind a wrong answer to the Review queue as a line in the
  format `- (YYYY-MM-DD) (lesson id): (idea missed)`, unless it's already there, and remove the placeholder line
  if it's still there.
- Don't change any other section.

Close with the score, the band, and the next step (the host-correct way to
start `vta-learn`: `/vta-learn` in Claude Code, "Use vta-learn" elsewhere).
