import { test, expect } from "vitest";
import { validateQuiz } from "../scripts/lib/quiz.js";

const q = (stage: string, over: Record<string, unknown> = {}) => ({
  stage, question: "Q?", options: ["a", "b", "c", "d"], correct: 0, explanation: "Because.", ...over,
});
const valid = () => ({ questions: [q("pre"), q("check"), q("check"), q("check"), q("post"), q("post")] });
const P = "phases/01-x/01-y/quiz.json";

test("valid 6-question quiz has no errors", () => {
  expect(validateQuiz(valid(), P)).toEqual([]);
});
test("5 questions is rejected", () => {
  const d = valid(); d.questions.pop();
  expect(validateQuiz(d, P).join("\n")).toContain("exactly 6");
});
test("wrong stage mix is rejected", () => {
  const d = valid(); d.questions[1] = q("pre");
  expect(validateQuiz(d, P).join("\n")).toContain("1 pre, 3 check, 2 post");
});
test("3 options is rejected", () => {
  const d = valid(); d.questions[2] = q("check", { options: ["a", "b", "c"] });
  expect(validateQuiz(d, P).join("\n")).toContain("4 options");
});
test("correct index out of range names the field and path", () => {
  const d = valid(); d.questions[3] = q("check", { correct: 4 });
  const out = validateQuiz(d, P).join("\n");
  expect(out).toContain("correct");
  expect(out).toContain(P);
});
test("empty explanation is rejected", () => {
  const d = valid(); d.questions[4] = q("post", { explanation: "  " });
  expect(validateQuiz(d, P).join("\n")).toContain("explanation");
});
test("non-object input is rejected with the path", () => {
  expect(validateQuiz(null, P)[0]).toContain(P);
});
