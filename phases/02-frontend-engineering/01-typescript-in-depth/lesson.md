# TypeScript in depth

> Types are the cheapest reviewer you will ever have: they read every line an agent writes, every time, for free.

**Type:** Build
**Prerequisites:** p01-l14
**Time:** ~90 minutes

## The problem

In Phase 1 you added types to a few scripts. Now the code gets bigger and an agent writes much of it. The most common agent failure in TypeScript is not a crash: it is a **silenced** compiler. Faced with a red squiggle, an agent will often write `as any`, `as unknown as Lesson` or `// @ts-ignore`. The error disappears and the bug stays, now hidden. To review that code you need to understand what the types are trying to tell you, and to model your data so that wrong states cannot be written at all.

## The concept


**Explore it:** [interactive explainer](explainer.html). Open the file in your browser, or ask your tutor: "show me the explainer". It is a simplified model, so use it to see the idea, then build the real thing below.
**Types describe the shape of values.** The compiler checks them before the code runs, then erases them. At runtime there is only JavaScript, so types never validate data that arrives from outside (a `fetch` response, a form, a file). You will meet that boundary again in Phase 5.

Five ideas carry most of the weight.

**1. Unions say "one of these".** A lesson is either written or planned:

```ts
type Status = "written" | "planned";   // a union of two string literals
```

**2. Discriminated unions make illegal states impossible.** Give each variant a shared field (the *discriminant*) and the compiler knows which other fields exist:

```ts
type Lesson =
  | { status: "written"; id: string; title: string; path: string }
  | { status: "planned"; id: string; title: string };

function open(lesson: Lesson): string {
  if (lesson.status === "written") {
    return lesson.path;      // allowed: narrowed to the written variant
  }
  return "coming soon";      // lesson.path here would be a compile error
}
```

**3. Narrowing** is how the compiler follows your checks. `typeof x === "string"`, `x !== undefined`, `"path" in x` and `lesson.status === "written"` each tell it more about the type inside that branch.

**4. Generics** let one function work for many types without losing track of which. A function that takes `T[]` and returns `T | undefined` keeps the item type intact:

```ts
function firstWhere<T>(items: T[], test: (item: T) => boolean): T | undefined {
  for (const item of items) if (test(item)) return item;
  return undefined;
}
```

**5. Utility types derive new types from old ones** so you never copy a shape by hand: `Pick<T, "id" | "title">`, `Omit<T, "path">`, `Partial<T>`, `Record<Status, number>`, and `ReturnType<typeof fn>`.

Two more that matter for review:

- **`unknown` versus `any`.** `any` switches the checker off for that value. `unknown` means "I do not know yet" and forces you to narrow before use. Prefer `unknown`.
- **`as` is a promise, not a check.** `data as Lesson` tells the compiler to believe you. If you are wrong, nothing stops you.

```mermaid
flowchart LR
  A[Outside data: unknown] -->|check it| B[Narrowed type]
  B --> C[Safe to use]
  A -.->|"as any (skips the check)"| D[Bug hidden until runtime]
```

Turn on `"strict": true` in `tsconfig.json` (new Next.js projects do). It enables `strictNullChecks`, which makes `undefined` something you must handle rather than a surprise.

## Build it

Model the course data in a scratch folder. In lesson 2 this file moves into your Next.js app.

1. Create `lab/` in your journey repo and a `lab/tsconfig.json` with `"strict": true`, `"module": "esnext"`, `"moduleResolution": "bundler"`, `"target": "es2022"`, `"noEmit": true`. Install `typescript` and `tsx` as dev dependencies.
2. In `lab/curriculum.ts` define a discriminated union `Lesson` on `status` (as above, plus `outcome: string` and `minutes: number` on both variants) and a `Unit` type with `id`, `title` and `lessons: Lesson[]`.
3. Write `findLesson(units: Unit[], id: string): Lesson | undefined`. Then write the generic `firstWhere<T>` and reimplement `findLesson` with it.
4. Write `lessonHref(lesson: Lesson): string` that returns the lesson's `path` for written lessons and `"/coming-soon"` for planned ones. (`path` here is just a placeholder; in lesson 5 the page URL and the markdown file location become two different things.) Delete the `path` check and watch the compiler stop you.
5. Derive types, never copy them: `type LessonSummary = Pick<Lesson, "id" | "title">`, and `type CountByStatus = Record<Status, number>` with a `countByStatus(units)` function.
6. Create `lab/demo.ts` that imports your functions, builds a small array of two units and prints `findLesson`, `lessonHref` and `countByStatus` results. Run `npx tsc --noEmit -p lab` and `npx tsx lab/demo.ts`. Both must be clean.
7. Commit: `ts: typed curriculum model`.

**Adapt it to your business:** model your own offering as a discriminated union (for example `product | service | package`, each with the fields only that kind needs) and write one function that prices any of them.

## Understand it

1. Why does `lesson.path` fail to compile in the `"planned"` branch, and what real bug does that prevent?
2. What is the difference between `as Lesson` and checking `lesson.status === "written"`?
3. A function returns `T | undefined`. What does `strictNullChecks` force every caller to do?
4. Why can't a type, by itself, protect you from a malformed API response?

## Verify it

Give an agent this: *"Add a `getLessonTitle(id)` helper and fix the TypeScript errors."* in a file that has two real type errors. Review its diff:

- Did it fix the cause, or reach for `any`, `as unknown as` or `@ts-ignore`?
- Search the diff: `git diff | grep -E "\bany\b|ts-ignore|as unknown"`.
- Does each new function return a type that makes the caller handle "not found"?

If it silenced anything, tell it to remove the cast and fix the data model instead, then check again.

## Ship it

Post a before/after: one function using `any` and the same function using a discriminated union, with the compiler error that proves the second one is safer. One line on what it caught.

## Exercises

1. **Easy:** Add a third status, `"draft"`, and let the compiler show you every place that now needs updating.
2. **Medium:** Write `groupBy<T, K extends string>(items: T[], key: (item: T) => K): Record<K, T[]>` and use it to group lessons by status.
3. **Hard:** Write a `parseLesson(input: unknown): Lesson` that checks every field at runtime and throws a clear message on bad data. Why does it still need `unknown` rather than `Lesson` as its parameter type?
