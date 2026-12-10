# Fetch and async

> Data arrives later. Async code is how you write "when it arrives, do this" without freezing the page.

**Type:** Build
**Prerequisites:** p01-l12
**Time:** ~90 minutes

## The problem

Almost everything real comes from somewhere else: lessons from a repository, products from a database, answers from an AI model. Getting it takes time and can fail. Agent code often handles only the happy path: no loading state, no error state, and a page that shows "undefined" when the network drops. You need to know how requests work, how `async`/`await` fits the event loop from lesson 11, and what to show while waiting or when it fails.

## The concept


**Explore it:** [interactive explainer](explainer.html). Open the file in your browser, or ask your tutor: "show me the explainer". It is a simplified model, so use it to see the idea, then build the real thing below.
**`fetch(url)`** asks the browser to make an HTTP request (lesson 2) and immediately returns a **Promise** — a placeholder for a value that will arrive later.

**`async`/`await`** lets you write promise code that reads top to bottom:

```ts
async function loadLesson(path: string): Promise<string> {
  const res = await fetch(path);          // pause this function, not the page
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${path}`);
  return await res.text();               // the body also arrives asynchronously
}
```

`await` pauses only *this function*. The event loop keeps running, so clicks and scrolling still work. When the response arrives, the rest of the function continues (via the microtask queue you met in lesson 11).

Three things agents often get wrong:

1. **`fetch` does not throw on 404 or 500.** It only throws when the network itself fails. Always check `res.ok`.
2. **Every request has three states:** loading, success and error. Design all three.
3. **Independent requests can run in parallel:** `await Promise.all([a(), b()])` is faster than awaiting them one after another.

```mermaid
stateDiagram-v2
  [*] --> Loading
  Loading --> Success: res.ok
  Loading --> Error: network failure or !res.ok
  Error --> Loading: Retry
```

**CORS.** A page can only read responses from another origin if that server allows it. GitHub's raw file server (`raw.githubusercontent.com`) allows it, which is why the next build works.

**Rendering untrusted HTML is dangerous.** `<script>` tags inserted with `innerHTML` don't run, but event-handler attributes do: `<img src=x onerror="...">` runs its code the moment the image fails to load. Your own course files are trusted; content from users or other sites must be sanitised first (for example with DOMPurify). You'll go deeper on this in Phase 7.

## Build it

Make site v1 render real lessons from this course's repository.

1. **Lesson list from data.** In `site/src/lessons.ts`, fetch `curriculum.json` from your fork:
   `https://raw.githubusercontent.com/<you>/vibe-to-agentic/main/curriculum.json`
   Write types for the units and lessons you need (reuse your exercise from lesson 12). Render phase headings and lesson links into `lessons.html`, linking to `lesson.html?id=<lesson id>`.
2. **Lesson page.** In `site/src/lesson.ts`, read the `id` from `new URLSearchParams(location.search)`, find the lesson in `curriculum.json`, then fetch `<path>/lesson.md`.
3. **Render the markdown.** Load the `marked` library with a classic script tag on `lesson.html` (`https://cdn.jsdelivr.net/npm/marked/marked.min.js`), tell TypeScript about it with `declare const marked: { parse(md: string): string };`, and put `marked.parse(text)` into your `<article>`.
4. **All three states.** Show "Loading…" first. On failure, show a clear message and a Retry button. For a `planned` lesson with no file yet, show "Coming soon" rather than an error.
5. **Test the failure.** In DevTools → *Network*, set throttling to *Offline* and reload. Your error state should appear, not a blank page.
6. `npm run build`, check both pages, commit: `site v1: lessons from the repo`.

**Adapt it to your business:** put three items your business offers (services, products, menu items) in a `data.json` file next to your page, fetch it, and render it — with loading and error states.

## Understand it

1. Why doesn't `await fetch(...)` freeze the page?
2. Your request got a 404 but no error was thrown. Why, and what check was missing?
3. When is it safe to put fetched content into `innerHTML`, and when isn't it?

## Verify it

Ask an agent to *"show the five most recent commits of this repo on the home page using the GitHub API"*. Review it:

- Does it check `res.ok`? Test it with a wrong repository name.
- Does it have loading and error states? Test it offline.
- What happens when GitHub's rate limit is hit (status 403)? Does the user see something sensible?
- Does it put any API text into `innerHTML` without escaping?

List what was missing and fix it.

## Ship it

Push. Post a short clip of your site loading a lesson straight from the repo, plus the "fetch doesn't throw on 404" lesson in one sentence.

## Exercises

1. **Easy:** Change two sequential `await`s into one `Promise.all` and measure the difference in the Network tab.
2. **Medium:** Add a simple cache: keep fetched lessons in a `Map` so revisiting a lesson doesn't refetch it.
3. **Hard:** Add a timeout using `AbortController` so a request that takes longer than 8 seconds shows the error state.
