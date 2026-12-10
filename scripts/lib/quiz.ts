const STAGES = { pre: 1, check: 3, post: 2 } as const;

/** Validate a lesson quiz.json. Returns errors prefixed with `path`; [] means valid. */
export function validateQuiz(data: unknown, path: string): string[] {
  const errors: string[] = [];
  const err = (m: string) => errors.push(`${path}: ${m}`);
  const questions = (data as { questions?: unknown })?.questions;
  if (!Array.isArray(questions)) {
    err('must be an object with a "questions" array');
    return errors;
  }
  if (questions.length !== 6) err(`must have exactly 6 questions, found ${questions.length}`);

  const counts: Record<string, number> = { pre: 0, check: 0, post: 0 };
  questions.forEach((raw, i) => {
    const q = (raw ?? {}) as Record<string, unknown>;
    const at = `question ${i + 1}`;
    if (typeof q.stage === "string" && q.stage in counts) counts[q.stage]++;
    else err(`${at}: stage must be pre, check or post`);
    if (typeof q.question !== "string" || !q.question.trim()) err(`${at}: question text is empty`);
    const opts = q.options;
    if (!Array.isArray(opts) || opts.length !== 4 || opts.some((o) => typeof o !== "string" || !o.trim()))
      err(`${at}: must have 4 options, all non-empty text`);
    if (!Number.isInteger(q.correct) || (q.correct as number) < 0 || (q.correct as number) > 3)
      err(`${at}: correct must be an index from 0 to 3`);
    if (typeof q.explanation !== "string" || !q.explanation.trim()) err(`${at}: explanation is empty`);
  });
  if (questions.length === 6 && Object.entries(STAGES).some(([s, n]) => counts[s] !== n))
    err(`stages must be 1 pre, 3 check, 2 post (found ${counts.pre} pre, ${counts.check} check, ${counts.post} post)`);
  return errors;
}

/** Across all quizzes: no option position may hold more than 40% of correct answers (checked from 20 questions up). */
export function checkAnswerBalance(corrects: number[]): string[] {
  if (corrects.length < 20) return [];
  const errors: string[] = [];
  for (let i = 0; i < 4; i++) {
    const n = corrects.filter((c) => c === i).length;
    if (n / corrects.length > 0.4)
      errors.push(`quizzes: option ${i + 1} is the correct answer in ${n} of ${corrects.length} questions; spread answers across positions`);
  }
  return errors;
}

/** Across all quizzes: the correct option may be the single longest option in at most 40% of questions (checked from 20 questions up). */
export function checkLengthBias(questions: { options: string[]; correct: number }[]): string[] {
  if (questions.length < 20) return [];
  const longest = questions.filter(({ options, correct }) => {
    const len = options.map((o) => o.length);
    const max = Math.max(...len);
    return len[correct] === max && len.filter((n) => n === max).length === 1;
  }).length;
  if (longest / questions.length <= 0.4) return [];
  return [`quizzes: the correct answer is the longest option in ${longest} of ${questions.length} questions; make wrong options as long and as plausible as the right one`];
}
