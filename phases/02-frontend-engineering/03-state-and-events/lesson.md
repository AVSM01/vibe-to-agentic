# State and events

> State is what your screen remembers. Everything the user can change should live in exactly one place.

**Type:** Build
**Prerequisites:** p02-l02
**Time:** ~90 minutes

## The problem

A lesson list that cannot be searched, filtered or ticked off is a document, not an app. As soon as something can change, you have to decide where that value lives, who may change it, and how the screen stays in step with it. Agent-written React fails here in a recognisable way: the same fact stored in two places that drift apart, a derived value kept in state and not updated, or a filter that works once and then shows stale results.

## The concept


**Explore it:** [interactive explainer](explainer.html). Open the file in your browser, or ask your tutor: "show me the explainer". It is a simplified model, so use it to see the idea, then build the real thing below.
**State is data a component remembers between renders.** React gives you `useState`:

```tsx
"use client";
import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);   // [current value, function to change it]
  return <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>;
}
```

Four facts explain nearly every state bug.

1. **A change to state re-runs the component function.** React calls it again, gets new JSX, and updates only what differs on the screen. This is a **render**. It does not mean the browser repaints everything.
2. **State is a snapshot.** Inside one render, `count` is a fixed number. Calling `setCount(count + 1)` three times in a row adds one, not three, because each call sees the same snapshot. When the new value depends on the old one, pass a function: `setCount(c => c + 1)`.
3. **Never mutate state.** Replace it. `items.push(x)` changes an array React cannot see change; `setItems([...items, x])` gives it a new array it can compare.
4. **Do not store what you can calculate.** If you can work a value out from existing state, calculate it during render.

```tsx
// Bad: two sources of truth that can disagree
const [lessons, setLessons] = useState(all);
const [visible, setVisible] = useState(all);

// Good: one source of truth, one derived value
const [query, setQuery] = useState("");
const visible = all.filter(l => l.title.toLowerCase().includes(query.toLowerCase()));
```

**Events.** You pass a function to `onClick`, `onChange`, `onSubmit` and so on. Pass the function itself (`onClick={handle}`), not its result (`onClick={handle()}` runs it during render, which is a bug). In a form field, a **controlled input** takes its value from state and reports changes back:

```tsx
<input value={query} onChange={e => setQuery(e.target.value)} />
```

**Lifting state up.** If two components need the same state, move it to their closest common parent and pass it down as props, along with a function to change it. Props go down, events go up.

```mermaid
flowchart TD
  P["LessonBrowser (owns query, done)"] -->|"query, onQueryChange"| S[SearchBox]
  P -->|"lessons, done, onToggle"| L[LessonList]
  S -->|"onChange event"| P
  L -->|"checkbox event"| P
```

**Client Components.** Components that use state or event handlers must run in the browser. In the App Router you mark them with `"use client"` at the top of the file. Keep that boundary as low in the tree as you can, so most of the page stays on the server.

## Build it

Make the lesson list interactive.

1. Create `src/components/LessonBrowser.tsx` with `"use client"` at the top. It receives `lessons: Lesson[]` and owns the search and progress state (more is added in step 3): `query: string` and `done: string[]` (ids of lessons the learner ticked).
2. Add a controlled search input. Compute `visible` from `lessons` and `query` during render. Do not store it in state.
3. Add a status filter: three buttons, "All", "Written" and "Planned", held in state. Use the `Status` type from lesson 1. Make the active button obvious and expose it with `aria-pressed`.
4. Add a checkbox on each lesson card to mark it done. Toggle by building a new array (no `push`, no `splice`). Show "3 of 12 done" computed from state.
5. Show an empty state ("No lessons match") when `visible` is empty.
6. Use `LessonBrowser` from `page.tsx`. The page itself stays a Server Component and passes the data in as props.
7. Test it by hand: type, filter, tick, untick, and filter again. Run `npm run build`, then commit: `site v2: search, filter, progress`.

**Adapt it to your business:** add a search box and a category filter to your own list from lesson 2.

## Understand it

1. After `setCount(count + 1)` runs, why does `count` still show the old value in the same function?
2. Why is `visible` better computed during render than stored in state?
3. What bug appears if you write `onClick={deleteItem(id)}`?
4. Two sibling components both need the search text. Where does it live, and how does each get it?

## Verify it

Ask an agent to *"add a favourites feature to the lesson list"*. Review it:

- Does it mutate state (`push`, `splice`, direct assignment) anywhere?
- Does it store a value that could be derived (a `favouriteCount`, a filtered list)?
- Are the checkboxes and buttons real, labelled controls you can reach with the keyboard?
- Is `"use client"` only on the component that needs it, or did it mark the whole page?

Fix what you find, then test again.

## Ship it

Post a short screen recording of searching, filtering and ticking lessons on site v2, with one sentence about the state you chose to keep (and the state you chose not to keep).

## Exercises

1. **Easy:** Make the search ignore case and leading or trailing spaces.
2. **Medium:** Add a "Clear all progress" button that asks for confirmation using an accessible inline confirm (not `window.confirm`).
3. **Hard:** Replace the several `useState` calls with one `useReducer` that handles `toggleDone`, `setQuery` and `setStatus` actions. Which version is easier to test, and why?
