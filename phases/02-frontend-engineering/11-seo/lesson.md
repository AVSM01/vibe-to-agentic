# SEO

> A page nobody can find or share properly might as well not exist. Good SEO is mostly good engineering plus honest content.

**Type:** Build
**Prerequisites:** p02-l10
**Time:** ~90 minutes

## The problem

You are building in public, and you want people, and search engines, to find the course. A Next.js site can be fast and beautiful and still show up as an untitled link with no preview when you paste it into X or LinkedIn, or be invisible to Google because nothing told it the pages exist. Agents often add keyword stuffing and fake review markup because they have read a lot of low-quality SEO advice. You need the small set of things that really matter, and the sense to ignore the rest.

## The concept


**Explore it:** [interactive explainer](explainer.html). Open the file in your browser, or ask your tutor: "show me the explainer". It is a simplified model, so use it to see the idea, then build the real thing below.
**What search engines need.**

1. **Crawlable:** pages reachable by plain links, rendered as HTML (your static pages from lesson 6 are), not blocked by `robots.txt`.
2. **Understandable:** a clear `<title>`, a meta description, one `<h1>`, a sensible heading outline, descriptive link text and image `alt` text.
3. **Worth ranking:** useful, original content. No technique replaces this, and none guarantees a ranking. Results take weeks and depend on competition.
4. **Fast and mobile-friendly:** the work you did in lesson 10 counts here.

**The Next.js Metadata API.** Instead of hand-writing `<head>` tags, export metadata from a layout or page:

```tsx
// Static
export const metadata: Metadata = {
  metadataBase: new URL("https://your-site.vercel.app"),
  title: { default: "Vibe to Agentic", template: "%s | Vibe to Agentic" },
  description: "A public course that turns a vibe coder into an agentic full stack engineer.",
  openGraph: { type: "website", siteName: "Vibe to Agentic" },
};

// Dynamic, per page
export async function generateMetadata(
  { params }: { params: Promise<{ phase: string; lesson: string }> },
): Promise<Metadata> {
  const { phase, lesson } = await params;
  const l = getLesson(phase, lesson);   // helper from lesson 5
  if (!l) return {};
  return {
    title: l.title,
    description: l.outcome,
    alternates: { canonical: `/phases/${phase}/${l.id}` },
  };
}
```

`metadataBase` lets relative URLs (canonical, images) resolve to absolute ones. The **canonical** tag says which URL is the real one when the same content is reachable at several addresses.

**Files Next.js generates for you:**

- `app/sitemap.ts` returns a list of all your URLs for search engines.
- `app/robots.ts` says what crawlers may fetch and points at the sitemap.
- `app/opengraph-image.tsx` (or one per route) makes the social preview image with `ImageResponse` from `next/og`: JSX in, a 1200 by 630 PNG out. In a dynamic route its function receives `params` as a Promise too, so `await` it.

**Structured data** is machine-readable facts about the page, written as JSON-LD (`schema.org` vocabulary) in a script tag. It can make results richer, and it helps tools understand what a page is. Use a type that matches the page honestly: `Article` for a lesson page, `CollectionPage` for a list of lessons. Google only shows rich results for some types and has been retiring others, so validate with the schema.org validator as well as Google's Rich Results Test. Never mark up things that are not on the page (fake ratings are a fast way to be penalised).

```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),   // prevents </script> injection
  }}
/>
```

This is one of the rare good uses of `dangerouslySetInnerHTML`, and the `<` escape matters whenever any value in the object could come from outside your own code.

**Check your work with real tools:** *View source* on a built page, Google's Rich Results Test, the Search Console URL inspection, and the social platforms' own preview debuggers.

```mermaid
flowchart LR
  P[Page] --> M["Metadata: title, description, canonical"]
  P --> J[JSON-LD]
  S[sitemap.ts] --> G[Search engine]
  R[robots.ts] --> G
  M --> G
  J --> G
  O["opengraph-image"] --> Sh[Link previews when shared]
```

## Build it

Make every page of site v2 findable and shareable.

1. In the root layout set `metadataBase`, a title template and a default description. Use your real site name and your real production URL (you will confirm it in lesson 12).
2. Add `generateMetadata` to the phase and lesson pages: unique `title`, `description` (from the lesson outcome) and `canonical`. Planned lessons that do not exist yet should not be indexed (`robots: { index: false }`).
3. Create `src/app/sitemap.ts` listing the home page, every phase page and every written lesson. Create `src/app/robots.ts` allowing everything and pointing at the sitemap.
4. Add `src/app/opengraph-image.tsx` for the site and a per-lesson one that shows the lesson title and phase. Test the URL in a browser.
5. Add JSON-LD (`CollectionPage` on phase pages, `Article` on lesson pages) through a small `JsonLd` component with the `<` escape.
6. Check with `npm run build && npm run start`: *View source* on a lesson page and find the title, description, canonical, `og:image` and the JSON-LD. Fix anything missing. Visit `/sitemap.xml` and `/robots.txt`.
7. Make sure every page has exactly one `<h1>` and every image has a meaningful `alt` (or `alt=""` if decorative).
8. Commit: `site v2: seo metadata, sitemap, og images, structured data`.

**Adapt it to your business:** write the title and description for your most important page the way a customer would search for it, and add `LocalBusiness` or `Organization` JSON-LD with only facts that are true and visible on the page.

## Understand it

1. What does a canonical URL tell a search engine?
2. What do `sitemap.ts` and `robots.ts` each do?
3. Why is it harmful to mark up a rating or review you do not actually show?
4. Why does server-rendered, static HTML help SEO compared with a page that builds its content in the browser?

## Verify it

Ask an agent to *"do SEO for the site"*. Review:

- Did it stuff keywords into titles, hidden text or alt attributes?
- Are titles and descriptions unique per page, or copied from the home page? Search the built pages.
- Did it add structured data for things that are not on the page (ratings, prices, events)?
- Does the sitemap include pages that return 404, or pages marked `noindex`?
- Did it block anything in `robots.txt` that should be public?

Use *View source*, not the code, as your evidence.

## Ship it

Paste a lesson URL into LinkedIn or X and screenshot the preview card. Post the before (bare link) and after (title, description, image), with the Metadata API as the one-line explanation.

## Exercises

1. **Easy:** Check your pages in Google's Rich Results Test and fix any warnings about your structured data.
2. **Medium:** Add `BreadcrumbList` structured data to lesson pages (Home, Phase, Lesson).
3. **Hard:** Add an RSS or JSON feed of newly written lessons at `app/feed.xml/route.ts` and link it in the page head.
