# Components, props and JSX

> A screen is a tree of small functions. Learn to cut the tree in the right places and agents become far easier to direct.

**Type:** Build
**Prerequisites:** p02-l01
**Time:** ~90 minutes

## The problem

Site v1 is one HTML file per page and a handful of scripts. That works until the same lesson card appears on the home page, the phase page and the search results, and you change it in three places. Agents make this worse: asked for a new screen, they tend to produce one 400-line file in which markup, data and behaviour are tangled. You need a way to build interfaces from reusable, testable pieces, and the vocabulary to tell an agent exactly where to cut.

## The concept


**Explore it:** [interactive explainer](explainer.html). Open the file in your browser, or ask your tutor: "show me the explainer". It is a simplified model, so use it to see the idea, then build the real thing below.
**A React component is a function that returns a description of UI.** You give it inputs (**props**) and it returns **JSX**, a syntax that looks like HTML but is JavaScript underneath.

```tsx
type LessonCardProps = {
  title: string;
  outcome: string;
  minutes: number;
};

export function LessonCard({ title, outcome, minutes }: LessonCardProps) {
  return (
    <article>
      <h3>{title}</h3>
      <p>{outcome}</p>
      <p>{minutes} min</p>
    </article>
  );
}
```

Rules worth memorising:

- **Component names start with a capital letter.** `<LessonCard />` is your component; `<article>` is an HTML element. Lowercase tells React it is a built-in tag.
- **`{}` in JSX means "run JavaScript here"**: `{minutes} min`, `{lessons.map(...)}`, `{isDone && <Badge />}`.
- **A component returns one root.** Wrap siblings in a parent element or a fragment (`<>...</>`).
- **Props flow down, one way.** A parent passes data to a child; a child never reaches up and changes it. If the child needs to change something, the parent passes a function (next lesson).
- **Props are read-only.** Never mutate them.
- **Lists use `.map()`** and every item needs a stable `key` (lesson 4 explains why).
- **HTML attributes are camelCase in JSX:** `className` (not `class`), `htmlFor` (not `for`).

Your semantic HTML and accessibility lessons still apply. JSX only changes how you write the elements; a `<button>` is still a `<button>`.

```mermaid
flowchart TD
  Page --> Header
  Page --> LessonList
  LessonList --> LessonCard1[LessonCard]
  LessonList --> LessonCard2[LessonCard]
  LessonList --> LessonCard3[LessonCard]
```

**Where to cut.** Make a component when a piece of UI repeats, when it has a name you would say out loud ("the lesson card"), or when a file becomes hard to read. Do not make one for every `div`.

**Next.js** is a framework built on React. It adds routing, rendering on the server, image handling and a build pipeline, so you do not assemble those yourself. Its **App Router** uses the `app/` folder. In the App Router every component is a **Server Component** by default, which runs on the server and sends HTML to the browser. That is fine for everything in this lesson, since these components only show data. Lesson 6 explains the difference properly.

## Build it

Start site v2, the Next.js rebuild of your course site.

1. Check Node: `node -v` must print 20.9 or higher (this course uses 22).
2. In your journey repo run:
   `npx create-next-app@latest site-v2 --ts --eslint --tailwind --app --src-dir --turbopack --import-alias "@/*" --use-npm --yes`
   The installer's own recommended defaults changed: they leave out `src/` and switch on **Cache Components**, an advanced caching model this course does not use yet. The flags above keep the `src/` layout the lessons assume. Then open `next.config.ts` and delete the `cacheComponents: true` and `partialPrefetching: true` lines (keep the `turbopack` block that wires up Tailwind). If you skip this, the build-time fetch in lesson 6 will not be static. (Tailwind is configured now; lesson 7 teaches it.)
3. `cd site-v2 && npm run dev` and open the address it prints. Delete the starter content in `src/app/page.tsx` so it returns a simple heading.
4. Copy your `lab/curriculum.ts` from lesson 1 into `site-v2/src/lib/curriculum.ts`, and add a `units` array with two units and about five lessons of static data.
5. Create `src/components/LessonCard.tsx` (as above, plus a link) and `src/components/LessonList.tsx` that takes `lessons: Lesson[]` and maps them to cards.
6. In `page.tsx`, render a heading and one `LessonList` per unit. Planned lessons should look different from written ones (a muted style and the words "Coming soon"). Use the discriminated union to decide, not a boolean you invented.
7. Run `npm run lint && npm run build`. The build checks types, but since Next.js 16 it no longer runs the linter, so run it yourself. Both must pass. Then commit: `site v2: scaffold, LessonCard and LessonList`.

**Adapt it to your business:** swap the static data for your own offering from lesson 1 and render it as a list of cards (a menu, a service list, a product grid).

## Understand it

1. What is the difference between `<lessonCard />` and `<LessonCard />`?
2. Why does React make props read-only, and what does a child do when it needs the parent's data to change?
3. When should a piece of JSX become its own component, and when is that over-splitting?
4. What does `{lessons.map(...)}` return, and why must the items have a `key`?

## Verify it

Ask an agent to *"add a Pricing section to the home page"*. Review the result:

- Did it put the data, markup and styling for the section into one file, or split out a component with typed props?
- Are the props typed? Is anything `any`?
- Is the markup semantic (a heading, a list, a real `<button>`) or a pile of `<div>`s with `onClick`?
- Did it add `"use client"` at the top without a reason? (You will learn why that matters in lesson 6; note it now.)

Ask it to fix what you found, then run `npm run build`.

## Ship it

Post a screenshot of the same card rendered in three places from one component, with the sentence "I changed it once and it changed everywhere."

## Exercises

1. **Easy:** Add an optional `badge?: string` prop to `LessonCard` and show it only when present.
2. **Medium:** Build a `Section` component that takes `title` and `children` (`React.ReactNode`) and use it to wrap each unit.
3. **Hard:** Add a `DifficultyDots` component (1 to 5 dots) that is accessible: a screen reader should hear "Difficulty 3 of 5", not five unlabelled circles.
