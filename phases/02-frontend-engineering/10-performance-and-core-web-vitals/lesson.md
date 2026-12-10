# Performance and Core Web Vitals

> Speed is a feature people feel before they can name it. Measure first, fix the biggest cause, measure again.

**Type:** Build
**Prerequisites:** p02-l09
**Time:** ~90 minutes

## The problem

Site v2 works, looks good and is full of libraries: React, a markdown renderer, a command palette, a query cache. Somewhere along the way it got heavier. Most visitors are on a mid-range phone and a mediocre connection, not your laptop on fast Wi-Fi. Slow pages lose visitors and rank lower. Agents optimise by superstition: they sprinkle `useMemo`, add lazy loading everywhere and call it done, without ever measuring. Performance work only counts when you can show the number moved.

## The concept


**Explore it:** [interactive explainer](explainer.html). Open the file in your browser, or ask your tutor: "show me the explainer". It is a simplified model, so use it to see the idea, then build the real thing below.
**Core Web Vitals** are three measurements of what users feel. Google evaluates them on real visits (the 75th percentile of page loads):

| Metric | What it measures | Good |
| --- | --- | --- |
| **LCP** (Largest Contentful Paint) | How long until the biggest thing in view (a hero image or heading) appears | 2.5 s or less |
| **INP** (Interaction to Next Paint) | How quickly the page responds visually after clicks, taps and key presses | 200 ms or less |
| **CLS** (Cumulative Layout Shift) | How much content jumps around while loading | 0.1 or less |

**Lab versus field.** *Lab* data comes from one simulated load on your machine (Lighthouse). It is repeatable and good for debugging. *Field* data comes from real visitors (PageSpeed Insights shows it once your site has enough traffic). Lighthouse cannot measure INP directly, because there is no real user interacting. It reports **Total Blocking Time (TBT)** as a lab stand-in, so a low TBT usually means a good INP.

**The method.**

1. **Measure** a *production build* (`npm run build && npm run start`). The dev server is deliberately slower and bigger.
2. **Throttle:** use Lighthouse's mobile preset, or DevTools' CPU and network throttling.
3. **Find the biggest cause**: the Lighthouse report's opportunities and the *Performance* panel's flame chart.
4. **Change one thing**, then measure again. Record the before and after.

**The usual causes, in the order they bite:**

- **Large or unsized images** hurt LCP and CLS. Use `next/image`: it serves right-sized modern formats, lazy-loads below-the-fold images and reserves space when you give `width` and `height`. Mark the one above-the-fold LCP image for preloading with the `preload` prop (the older `priority` prop is deprecated since Next.js 16). Never lazy-load it.
- **Fonts** that load late cause invisible text or layout jumps. `next/font` self-hosts a font and sets size-adjusted fallbacks so text does not shift when the real font arrives.
- **Too much JavaScript** hurts INP and TBT. Keep `"use client"` boundaries small (lesson 6). Load heavy, rarely-used Client Components only when needed, with `next/dynamic` or a dynamic `import()` (the command palette does not need to be in the first bundle if it only opens on demand). Server Components, such as your markdown renderer, send no component JavaScript to the browser, so do not lazy-load those.
- **Heavy third-party scripts** (analytics, chat widgets). Load them with `next/script` and a late strategy, or drop them.
- **Layout shift** from content that appears with no reserved space: images without sizes, banners inserted above existing content, late-loading embeds. Reserve the space.
- **Slow responses** from the server or an API. Static pages (lesson 6) avoid this entirely.

**Re-renders are rarely the problem.** Before reaching for `useMemo`, check the *Performance* panel. Most slowness in this kind of site is network and JavaScript size, not component renders.

```mermaid
flowchart LR
  M[Measure production build, mobile] --> F[Find the biggest cause]
  F --> C[Change one thing]
  C --> R[Re-measure and record]
  R -->|"not good enough"| F
```

## Build it

Take site v2 from "works" to "fast".

1. **Baseline.** Build and run the production site. In Chrome DevTools → *Lighthouse*, run **Mobile** with Performance and Accessibility ticked, on the home page and one lesson page. Write down: Performance score, LCP, TBT, CLS. Save the report.
2. **Bundle weight.** Run `npx next analyze`, the built-in analyzer for Turbopack (Next.js 16 no longer prints first-load sizes in the build output, and the older `@next/bundle-analyzer` plugin is for Webpack). Find the three largest client-side pieces. Which libraries are they?
3. **Fix the biggest one first.** Common results: load the search dialog on demand with `next/dynamic`; move anything that does not need the browser out of `"use client"` files; replace a large client-side library with a smaller one or with server-side work.
4. **Fonts and images.** Use `next/font` for your font. Replace any `<img>` with `next/image` and give it sizes. Make sure the lesson page and home page reserve space so nothing jumps.
5. **Second measurement.** Re-run Lighthouse on the same pages. Record the numbers again. Repeat steps 2 to 4 until Performance is **95 or higher** on mobile, or you have a written reason for any remaining gap.
6. **Check a real interaction.** In the *Performance* panel, record typing in the search box and opening the dialog. Is there any long task (a red-flagged block over 50 ms)?
7. Create `docs/performance.md` in your repo with a before/after table (metric, before, after, what you changed). `npm run build`, commit: `site v2: performance pass`.

**Adapt it to your business:** run Lighthouse on your current business website or page and write down the single biggest issue it reports.

## Understand it

1. What do LCP, INP and CLS each tell you about what a visitor feels?
2. Why should you measure a production build rather than `npm run dev`?
3. Why is TBT used in Lighthouse instead of INP?
4. An agent "optimised" the app by wrapping every component in `React.memo` and `useMemo`. What question should you ask first?

## Verify it

Ask an agent to *"make my site faster"* and let it make changes. Review:

- Did it measure before changing anything? Ask for the baseline numbers.
- Did the score actually improve? Re-run Lighthouse yourself on the same page and preset.
- Did it lazy-load the LCP image, or forget to mark it with `preload`?
- Did it remove accessibility features or content to gain points (for example deleting alt text, or hiding the search for the test)?
- Did it add a new heavy dependency to fix a small problem?

Keep only the changes you can prove helped.

## Ship it

Post the before/after Lighthouse scores with one sentence on the single change that gave the biggest gain. Specific numbers are the most shareable kind of post.

## Exercises

1. **Easy:** Find an image on your site with no `width` and `height` and measure its effect on CLS before and after fixing it.
2. **Medium:** Throttle the CPU 6x in DevTools and find the slowest interaction on site v2. Fix it.
3. **Hard:** Check your deployed site on PageSpeed Insights once it has visitors. Compare lab and field data and explain any gap.
