# Next.js routing

> In the App Router the folder tree is the site map. Learn the file names and you can read any Next.js project at a glance.

**Type:** Build
**Prerequisites:** p02-l04
**Time:** ~90 minutes

## The problem

Site v1 needed a `lesson.html?id=...` page and JavaScript to pick the lesson out of the query string. A real site gives every lesson its own address: `/phases/p02/p02-l05`. That is better for sharing, for search engines and for the back button. Next.js builds those pages from your folder structure, but it has conventions an agent can apply wrongly, and recent versions changed some of them. Dynamic route parameters, for example, are now asynchronous, and code copied from older tutorials fails.

## The concept


**Explore it:** [interactive explainer](explainer.html). Open the file in your browser, or ask your tutor: "show me the explainer". It is a simplified model, so use it to see the idea, then build the real thing below.
**Folders are routes. Special files define what each route does.** In `src/app/`:

| File | Purpose |
| --- | --- |
| `page.tsx` | The UI for that URL. A folder with no `page.tsx` is not a page. |
| `layout.tsx` | UI shared by the route and everything under it. It stays mounted when you navigate between children. |
| `loading.tsx` | Shown while the route's content loads. |
| `error.tsx` | Shown if something in the route throws (must be a Client Component). |
| `not-found.tsx` | Shown when `notFound()` is called or no route matches. |

The root `layout.tsx` is required and holds `<html>` and `<body>`. Nested layouts wrap their children, so a header written once in the root layout appears on every page.

**Dynamic segments** use square brackets:

```
src/app/
  page.tsx                                 ->  /
  phases/
    [phase]/
      page.tsx                             ->  /phases/p02
      [lesson]/
        page.tsx                           ->  /phases/p02/p02-l05
```

In recent Next.js versions `params` is a **Promise**, so the page is `async` and you `await` it:

```tsx
export default async function LessonPage({
  params,
}: {
  params: Promise<{ phase: string; lesson: string }>;
}) {
  const { phase, lesson } = await params;
  // ...
}
```

Forgetting the `await` is the most common mistake in agent-written Next.js code, and older tutorials (written when `params` was a plain object) show the wrong pattern. The same applies to `searchParams`, and to `cookies()` and `headers()`.

**Static generation for dynamic routes.** If every lesson is known at build time, export `generateStaticParams` and Next.js pre-builds one HTML file per lesson:

```tsx
export function generateStaticParams() {
  return allUnits().flatMap(u => u.lessons.map(l => ({ phase: u.id, lesson: l.id })));
}
```

**Navigation.** Use `<Link href="/phases/p02">` from `next/link` for internal links. It prefetches the destination and swaps the page without a full reload. Use a plain `<a>` for external sites. In a Client Component, `useRouter` from `next/navigation` navigates from code, and `usePathname` tells you where you are (useful for highlighting the current link).

**Not found.** When the id in the URL matches nothing, call `notFound()` from `next/navigation`. Visitors get a proper 404 (and so do search engines), not an empty page.

```mermaid
flowchart TD
  R["app/layout.tsx (header, footer)"] --> H["app/page.tsx  /"]
  R --> P["app/phases/[phase]/page.tsx"]
  P --> L["app/phases/[phase]/[lesson]/page.tsx"]
  L -.->|"unknown id"| N["not-found.tsx (404)"]
```

## Build it

Give every lesson its own URL.

1. In `src/lib/curriculum.ts` (from lesson 2) add `phase: string` and `prereqs: string[]` to `Lesson`, and add helpers: `allUnits()`, `getUnit(id)`, `getLesson(unitId, lessonId)` (each returning `undefined` when missing).
2. Edit `src/app/layout.tsx`: add a header with the site name and a link to home, and a `<main>` around `children`. Set a skip link as the first focusable element (lesson 8 of Phase 1).
3. Create `src/app/phases/[phase]/page.tsx` listing that unit's lessons as links. Create `src/app/phases/[phase]/[lesson]/page.tsx` showing the title, outcome, prerequisites and minutes. Remember to `await params`.
4. Export `generateStaticParams` for both dynamic routes.
5. Call `notFound()` for unknown ids and add a friendly `src/app/not-found.tsx`.
6. Add a `loading.tsx` for the phases route. With static data you will not see it; it only appears when a route waits on slow server-side work.
7. Highlight the current page's link in the header using `usePathname` in a small Client Component.
8. Run `npm run build` and read the route table it prints. Read the legend printed under the table: which routes are static, which are prerendered with dynamic parts, and which are rendered per request?
9. Commit: `site v2: lesson routes`.

**Adapt it to your business:** add a `/services/[slug]` (or `/menu/[item]`) route with its own page for each item on your list.

## Understand it

1. How does Next.js turn `app/phases/[phase]/[lesson]/page.tsx` into URLs?
2. Why must a page read its route parameters with `await params`?
3. What is the difference between `layout.tsx` and `page.tsx`, and which one stays mounted when you navigate?
4. Why call `notFound()` rather than rendering "Lesson not found" inside a normal page?

## Verify it

Ask an agent to *"add a /blog/[slug] page"*. Review:

- Does it `await params`, or treat it as a plain object (an older pattern that no longer works)?
- Does it use `<Link>` for internal navigation?
- What happens at `/blog/does-not-exist`: a 404, or a blank page or crash?
- Did it create a `page.tsx` where you only wanted a layout, or put shared UI in every page instead of a layout?

Run `npm run build` and fix whatever the compiler and route table reveal.

## Ship it

Post the route table from your build output next to your folder tree, with the line "my site map is my file tree."

## Exercises

1. **Easy:** Add "previous lesson" and "next lesson" links at the bottom of each lesson page.
2. **Medium:** Add a catch-all or optional route for docs (`app/docs/[...slug]/page.tsx`) and explain the difference between `[slug]` and `[...slug]`.
3. **Hard:** Use a route group `(marketing)` so the home and about pages share a different layout from the lesson pages, without changing their URLs.
