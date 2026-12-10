# Server and client components, and loading data

> Every component runs somewhere. Choosing where is the most important decision in a modern Next.js app.

**Type:** Build
**Prerequisites:** p02-l05
**Time:** ~90 minutes

## The problem

In Phase 1 your page downloaded JavaScript, which then fetched `lesson.md`, which then rendered it. The visitor saw "Loading..." first, and a search engine often saw nothing. Next.js lets the *server* do that work ahead of time and send finished HTML. But that only helps if you understand which components run where. Agents get this wrong in both directions: they slap `"use client"` on everything (so you ship far more JavaScript than needed and lose the benefits), or they use `useState` in a server file and get an error they then "fix" in the wrong way.

## The concept


**Explore it:** [interactive explainer](explainer.html). Open the file in your browser, or ask your tutor: "show me the explainer". It is a simplified model, so use it to see the idea, then build the real thing below.
**Two kinds of component, one tree.**

| | Server Component (default) | Client Component (`"use client"`) |
| --- | --- | --- |
| Runs | On the server, at build time or per request | On the server for the first HTML, **and** in the browser |
| Can be `async` and `await` data | Yes | No |
| Can read files, a database, secrets | Yes | No |
| Can use `useState`, `useEffect`, event handlers, `window` | No | Yes |
| JavaScript sent to the browser | None for the component itself | Its code, plus everything it imports |

**`"use client"` marks a boundary.** The file that has it, and everything that file imports, becomes part of the browser bundle. Put it on the smallest component that needs interactivity (a search box, a toggle), not on the page.

**What can cross the boundary.** A Server Component can render a Client Component and pass it props, but those props must be **serialisable**: strings, numbers, booleans, arrays, plain objects. Functions and class instances cannot cross. A Client Component can also receive Server Components as `children`, which lets you wrap server-rendered content in an interactive shell.

```mermaid
flowchart TD
  Page["page.tsx (server): reads lesson.md"] --> Article["Markdown article (server)"]
  Page --> Shell["ProgressToggle (client)"]
  Shell --> Btn["button, useState, onClick"]
```

**Secrets.** Server code can read `process.env.SECRET_KEY`. Anything in a Client Component, or any variable named `NEXT_PUBLIC_*`, is **visible to every visitor**. Never put an API key behind a `NEXT_PUBLIC_` name.

**Loading data on the server.** Because a Server Component can be `async`, fetching is just `await`:

```tsx
export default async function LessonPage({ params }: { params: Promise<{ lesson: string }> }) {
  const { lesson } = await params;
  const md = await readLessonMarkdown(lesson);   // fs or fetch, runs on the server
  return <Article markdown={md} />;
}
```

With `generateStaticParams` (lesson 5) and no request-time data such as cookies, Next.js renders each page **once at build time** into static HTML. That is the fastest and cheapest outcome: a CDN hands out a file. A page becomes dynamic (rendered per request) when it reads request data such as `cookies()`, `headers()` or `searchParams`.

**Rendering untrusted markdown.** Lesson 13 of Phase 1 warned against `innerHTML`. In React the equivalent is `dangerouslySetInnerHTML`, and it carries the same risk. A library such as `react-markdown` turns markdown into React elements instead, so it does not execute HTML in the text by default. Do not add a plugin that allows raw HTML unless you trust the source. Your own course files are trusted, user comments are not.

**Newer caching.** Next.js 16 adds an opt-in model called Cache Components, using the `"use cache"` directive, for mixing static and dynamic content in one page. You do not need it for this site: pure build-time data is already static.

## Build it

Render real lesson content on site v2, built into static HTML.

1. Decide where the markdown comes from. Pick one:
   - **Fetch at build time** from your fork: `https://raw.githubusercontent.com/<you>/vibe-to-agentic/main/<path>/lesson.md`, or
   - **Read from disk** with `fs/promises`, only if the markdown is committed inside your own repo (copy the `phases/` folder in, or use a git submodule). A separate clone sitting next to your repo will not exist on the host in lesson 12.
   Write `src/lib/lessons.ts` with `readLessonMarkdown(path: string): Promise<string | undefined>`. Return `undefined` on a missing file or a non-OK response, so the page can call `notFound()`.
2. Install `react-markdown` and `remark-gfm`. Create `src/components/Article.tsx` that renders markdown, with styled headings, lists, tables and code blocks.
3. In `phases/[phase]/[lesson]/page.tsx`, `await` the markdown, call `notFound()` when it is missing, and render `Article`. Planned lessons (no `path`) show "Coming soon".
4. Mermaid diagrams appear as code blocks. That is fine for now; handle them in the Hard exercise.
5. Make the progress tick from lesson 4 a small `ProgressToggle` client component placed on the lesson page. Keep the page and the article as Server Components.
6. Run `npm run build`. Open the `.next/server` output or the route table to confirm the lesson pages are static. Then run the production build (`npm run start`) with DevTools → *Network* open: the lesson text should be in the first HTML response, not fetched afterwards.
7. Show each lesson's interactive explainer on its page. Every lesson folder holds an `explainer.html`. `raw.githubusercontent.com` serves it as plain text, so an iframe pointed at the URL would show source code, not a page. Instead fetch it at build time like the markdown (generalise `readLessonMarkdown` into `readLessonFile(path, name)`) and pass the string to a `LessonExplainer` Server Component that renders `<iframe srcDoc={html} sandbox="allow-scripts" title="Interactive explainer: {lesson title}" loading="lazy" className="h-[28rem] w-full rounded-lg border" />`. Put it inside a `<details>` so readers open it when they want it. Never add `allow-same-origin` next to `allow-scripts`: together they let the embedded page remove its own sandbox. Without it, the page runs in an opaque origin and cannot read your cookies or storage. Render nothing when the file is missing.
8. Compare with site v1: in v1 *View source* showed an empty `<article>`. In v2 it contains the lesson, and the explainer opens inside it. Commit: `site v2: lessons rendered on the server`.

**Adapt it to your business:** write one page of your own content (an About, a service description, a policy) as markdown in a `content/` folder and render it with the same component.

## Understand it

1. Which of these needs `"use client"`: a component that reads `lesson.md` with `fs`; a button that toggles a checkbox; a heading? Why?
2. Why can't a Server Component pass an `onClick` function to a Client Component as a prop?
3. What makes a page static, and what turns it dynamic?
4. Why is `NEXT_PUBLIC_OPENAI_KEY` a serious mistake?

## Verify it

Ask an agent to *"show the five latest commits on the home page"* (use the public GitHub API). Review:

- Is the fetch in a Server Component (`async` function, no `useEffect`), or did it build a client-side fetch and a loading spinner for no reason?
- Is `"use client"` at the top of the page or the layout? Move it down to the smallest component.
- Does it handle a failed request (`res.ok`) and a rate limit?
- Does it put any key or token behind `NEXT_PUBLIC_`?

Check the browser's *Network* tab and *View source* to see where the data actually arrived.

## Ship it

Post the "View source" comparison: site v1 (empty article) next to site v2 (full lesson), and one sentence on why that matters for search and for slow phones.

## Exercises

1. **Easy:** Add `export const dynamicParams = false;` to the lesson route and explain what a visitor to an unknown lesson now gets.
2. **Medium:** Generate a table of contents from the markdown headings in a Server Component.
3. **Hard:** Render mermaid code blocks as diagrams. Which part must be a Client Component, and why does the rest of `Article` stay on the server?
