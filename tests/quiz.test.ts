import { describe, it, test, expect } from "vitest";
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

import { checkAnswerBalance } from "../scripts/lib/quiz.js";
describe("checkAnswerBalance", () => {
  it("rejects a set where one option position holds over 40% of answers", () => {
    const errs = checkAnswerBalance([...Array(16).fill(1), 0, 2, 3, 0]);
    expect(errs).toHaveLength(1);
    expect(errs[0]).toMatch(/option 2/i);
  });
  it("accepts a balanced set", () => {
    expect(checkAnswerBalance([0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3])).toEqual([]);
  });
});

import { checkLengthBias } from "../scripts/lib/quiz.js";
describe("checkLengthBias", () => {
  const longest = { options: ["a", "bb", "this one is clearly the longest", "dd"], correct: 2 };
  const shortest = { options: ["much longer wrong answer", "x", "another long wrong one", "wrong again here"], correct: 1 };
  it("rejects a set where the correct option is the longest more than 40% of the time", () => {
    const errs = checkLengthBias([...Array(18).fill(longest), shortest, shortest]);
    expect(errs).toHaveLength(1);
    expect(errs[0]).toMatch(/longest option/i);
  });
  it("accepts a set where the correct option is rarely the longest", () => {
    expect(checkLengthBias([...Array(5).fill(longest), ...Array(15).fill(shortest)])).toEqual([]);
  });
  it("skips sets under 20 questions", () => {
    expect(checkLengthBias(Array(10).fill(longest))).toEqual([]);
  });
  it("does not count a tie for longest", () => {
    const tie = { options: ["same", "same", "same", "same"], correct: 0 };
    expect(checkLengthBias(Array(20).fill(tie))).toEqual([]);
  });
});
