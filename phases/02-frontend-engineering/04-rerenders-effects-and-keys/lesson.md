# Re-renders, effects and keys

> Most "mysterious" React bugs are one of three things: a render you did not expect, an effect you did not need, or a key you did not think about.

**Type:** Build
**Prerequisites:** p02-l03
**Time:** ~90 minutes

## The problem

Your progress checkboxes work, until you refresh and everything is unticked. The obvious fix is `localStorage`, and the obvious agent-written fix produces a new bug: a red "Hydration failed" error in the console, or a flash of the wrong content. Underneath is a gap in the mental model. You need to know when React runs your code, what an effect is for, and how React tells list items apart. Without that, you cannot tell whether an agent's `useEffect` is a fix or a new source of bugs.

## The concept


**Explore it:** [interactive explainer](explainer.html). Open the file in your browser, or ask your tutor: "show me the explainer". It is a simplified model, so use it to see the idea, then build the real thing below.
**When does a component re-render?** Mainly when its own state changes or its parent re-renders. (A component that reads a React context also re-renders when that context's value changes.) Passing the same props does not stop it. Renders are normally cheap, so re-rendering is not the problem to solve. Do not scatter `useMemo`, `useCallback` and `React.memo` over code until you have measured a slow screen (lesson 10 shows how). Recent Next.js versions can also opt in to the React Compiler, which adds most of this memoization for you.

**Rendering must be pure.** A component function should calculate JSX from its props and state and do nothing else: no writing to variables outside it, no network calls, no reading `localStorage`. React may call it more than once. Side effects belong in event handlers or effects.

**An effect is for synchronising with something outside React.**

```tsx
useEffect(() => {
  document.title = `${done.length} lessons done`;   // sync with the browser
}, [done]);                                         // re-run only when `done` changes
```

An effect:

- runs **after** the component has rendered and appeared on screen, and **only in the browser**;
- re-runs when anything in its **dependency array** changes (an empty array `[]` means once after mount);
- can return a **cleanup** function, which runs before the next run and on unmount (use it to remove listeners, clear timers, abort requests).

In development, React Strict Mode mounts, unmounts and re-mounts every component once to expose effects with no cleanup. A double-running effect in dev is a hint, not a bug in React.

**You might not need an effect.** Effects are the most overused tool in React. Do not use one to:

- calculate a value from props or state (just calculate it while rendering);
- respond to a click (put the logic in the event handler);
- reset state when a prop changes (give the component a `key`).

Use one to subscribe to a browser API, start a timer, connect a socket, or read browser-only data after the first render.

**Keys.** When you render a list, React uses `key` to match each item to the same item in the previous render.

```tsx
{lessons.map(lesson => <LessonCard key={lesson.id} {...lesson} />)}   // stable id
{lessons.map((lesson, i) => <LessonCard key={i} {...lesson} />)}      // index: breaks on reorder
```

Use a stable, unique id from your data. With the index as key, deleting or reordering items makes React attach the wrong state (text typed into an input, a toggle held inside the item) to the wrong row. State that lives in your data, such as a `done` list of ids, follows the right item whatever the key.

**Hydration.** Next.js renders your component to HTML on the server. The browser then loads the JavaScript and **hydrates** it: it attaches your event handlers to that HTML and expects the first browser render to produce the same markup. The server has no `localStorage`, so if the first render reads it, the browser output differs from the server HTML and React reports a mismatch.

```mermaid
sequenceDiagram
  participant S as Server
  participant B as Browser
  S->>B: HTML (progress: empty)
  B->>B: Hydrate, first render must match (progress: empty)
  B->>B: Effect runs after mount: read localStorage
  B->>B: setState(saved progress), re-render
```

The safe pattern: render the empty state first, then load the saved value in an effect.

## Build it

Persist progress on site v2 without hydration errors.

1. Create a hook in `src/lib/useProgress.ts` (it is only imported by Client Components, so it needs no directive of its own) that returns `{ done, toggle, ready }`:
   - `done` starts as `[]` and `ready` as `false`;
   - an effect with `[]` dependencies reads `localStorage.getItem("vta-done")` inside `try/catch` (it can throw in private mode), parses it, **validates that it is an array of strings**, then sets `done` and `ready`;
   - a second effect writes `done` back whenever it changes, but only once `ready` is true (otherwise you overwrite saved data with `[]` on first load).
2. Use the hook in `LessonBrowser`. Show the "N of 12 done" counter only when `ready`, so the server and first client render agree.
3. Prove there is no hydration warning: open DevTools, reload, and check the console.
4. Prove the keys matter. Add an uncontrolled notes field to each `LessonCard`: `<input placeholder="Notes" />` with no `value` prop, so the text lives inside the card. Temporarily change the list to `key={index}`, type "hello" into the *second* card's notes, then type in the search box so the list filters. The text now sits in the wrong lesson. Restore `key={lesson.id}` and repeat: it stays with the right lesson. (Your `done` checkboxes would not show the bug, because they read from an array of ids.)
5. Add an effect with a cleanup: pressing `/` focuses the search box (`keydown` listener added and removed). Confirm in dev that only one listener is active.
6. `npm run build`, then commit: `site v2: persistent progress`.

**Adapt it to your business:** persist something on your own list, such as a favourite or a "saved for later" mark.

## Understand it

1. Name the two things that cause a component to re-render.
2. Why can't you read `localStorage` while rendering in a Next.js component?
3. What does the cleanup function in an effect do, and what goes wrong if you forget it?
4. Why does `key={index}` cause bugs when a list is filtered or reordered?

## Verify it

Ask an agent to *"keep the search text in the URL so it survives a refresh"* or *"sync the theme with localStorage"*. Review it:

- Is every `useEffect` doing something that truly lives outside React, or is it computing a value or reacting to a click?
- Does each effect have the right dependency array, and a cleanup where it adds a listener or timer?
- Does it read browser-only APIs during render? Look for `window`, `document` and `localStorage` outside effects and handlers.
- Does the first render match the server HTML?

Rewrite one unnecessary effect as plain calculation or an event handler.

## Ship it

Post the hydration error you hit (screenshot of the console), what caused it and the three-line fix. Debugging stories get shared more than finished features.

## Exercises

1. **Easy:** Find an effect in your code that should be an event handler, and move it.
2. **Medium:** Store `done` as a `Set`-like structure, but save it as an array, and handle corrupted saved data gracefully.
3. **Hard:** Replace the two effects with `useSyncExternalStore` subscribed to the `storage` event, so a second browser tab updates when the first changes progress. Why is this the more correct tool for an external store?
