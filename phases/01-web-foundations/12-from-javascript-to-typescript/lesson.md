# From JavaScript to TypeScript

> Types are notes the computer checks for you. They catch the agent's mistakes before your users do.

**Type:** Build
**Prerequisites:** p01-l11
**Time:** ~75 minutes

## The problem

JavaScript lets you pass a number where a string was expected, read a property that doesn't exist, or call a function with the wrong arguments — and only tells you when the code runs, often in front of a user. When agents write hundreds of lines at a time, you can't run every path by hand. TypeScript checks those mistakes *before* the code runs. It's also the language of the whole reference stack in this course (MERN + TypeScript), so everything from Phase 2 onwards builds on this lesson.

## The concept


**Explore it:** [interactive explainer](explainer.html). Open the file in your browser, or ask your tutor: "show me the explainer". It is a simplified model, so use it to see the idea, then build the real thing below.
**TypeScript is JavaScript plus type annotations.** The compiler (`tsc`) checks the types, then removes them and outputs plain JavaScript the browser can run. Types never exist at runtime.

```mermaid
graph LR
  A["app.ts<br/>(JS + types)"] -->|"tsc checks types"| B{"Errors?"}
  B -->|"yes"| C["Fix before running"]
  B -->|"no"| D["app.js<br/>(plain JS)"] --> E["Browser"]
```

The parts you'll use daily:

```ts
type Lesson = {
  id: string;
  title: string;
  minutes: number;
  status: "written" | "planned";   // a union: only these two strings are allowed
  path?: string;                    // optional
};

function lessonUrl(lesson: Lesson): string {
  return `lesson.html?id=${lesson.id}`;
}

lessonUrl({ id: "p01-l12", title: "TS", minutes: "75", status: "written" });
//                                          ~~~~ Error: Type 'string' is not assignable to type 'number'.
```

- **Inference:** you rarely annotate variables — `const n = 3` is already a `number`. Annotate function parameters and the shapes of your data.
- **`strict: true`:** always on. It makes TypeScript check `null` and `undefined`, which catches the most common real bug: "cannot read properties of null".
- **Narrowing:** `document.querySelector` returns `Element | null`. TypeScript forces you to handle `null` before using it — exactly the bug from lesson 10.
- **`any` turns checking off.** Agents reach for it when stuck. Treat every `any` as a question to answer.

## Build it

Convert site v1's scripts to TypeScript, compiled with `tsc`.

1. In `site/`, run `npm init -y` and `npm install --save-dev typescript`.
2. Create `site/tsconfig.json`:
   ```json
   {
     "compilerOptions": {
       "target": "ES2022", "module": "ES2022", "lib": ["ES2022", "DOM"],
       "strict": true, "rootDir": "src", "outDir": "js"
     },
     "include": ["src"]
   }
   ```
3. Move `site/app.js` to `site/src/app.ts`. Add `"build": "tsc"` and `"watch": "tsc --watch"` to the `scripts` in `site/package.json`.
4. Run `npm run build`. Read every error. Fix them properly: handle `null` from `querySelector`, type your theme as `"light" | "dark"`, type the `KeyboardEvent` in your shortcut handler. No `any`.
5. Point your pages at the output: `<script type="module" src="js/app.js"></script>`. Add `site/js/` to `.gitignore` — it's built output, not source.
6. Reload the site and check dark mode and shortcuts still work.
7. Commit: `site v1: TypeScript`.

**Adapt it to your business:** write a `type` for the main thing your business deals with — a booking, an order, a product, a patient appointment. What fields are required? Which are optional? Which can only be one of a few values?

## Understand it

1. Why don't TypeScript types slow down your site at runtime?
2. Why does TypeScript make you handle `null` from `document.querySelector`?
3. What's the risk when an agent fixes a type error by adding `any` or `as SomeType`?

## Verify it

Ask your agent to add a feature to `app.ts` — for example *"show a toast when the theme changes"*. Then review its types:

- Did it use `any`, `as`, or `// @ts-ignore` anywhere? For each one, can you replace it with a real type or a `null` check?
- Did it use `!` (the non-null assertion) to silence a `null` warning? What happens if that element is ever missing?
- Does `npm run build` pass with zero errors?

Record each escape hatch you found and how you removed it.

## Ship it

Push. Post the first real bug TypeScript caught in your own code, with the error message.

## Exercises

1. **Easy:** Write the `Lesson` type above and three lesson objects that use it, one with an error. Read the compiler's message.
2. **Medium:** Write a function `totalMinutes(lessons: Lesson[]): number` and a function that returns only written lessons, with types and no `any`.
3. **Hard:** Write a type for this course's `curriculum.json` units and lessons, then load the file into a typed variable and see what the compiler complains about.
