# Responsive, mobile-first design

> Design for the smallest screen first; let bigger screens add, not repair.

**Type:** Build
**Prerequisites:** p01-l06
**Time:** ~60 minutes

## The problem

Most of your users — especially in India — will open your site on a phone, often a mid-range Android on a patchy connection. Pages designed on a laptop and "made responsive" afterwards tend to have text too small to read, buttons too close to tap, tables that scroll sideways and images that take ages to load. Agents default to desktop layouts unless told otherwise. Starting from the phone fixes most of this by default.

## The concept


**Explore it:** [interactive explainer](explainer.html). Open the file in your browser, or ask your tutor: "show me the explainer". It is a simplified model, so use it to see the idea, then build the real thing below.
**Mobile-first** means your base CSS (with no media query) is the phone layout. Then you add **media queries** that *enhance* the layout once there's room:

```css
/* Base: phone — single column */
.page { display: grid; gap: 1rem; }

/* From 768px wide and up: add the sidebar */
@media (min-width: 768px) {
  .page { grid-template-columns: 1fr 250px; }
}
```

Using `min-width` (not `max-width`) keeps each step additive, so you rarely undo rules.

Other tools that make pages fluid without breakpoints:

- **Fluid widths:** `max-width: 70ch` with `width: 100%` instead of fixed pixel widths.
- **`clamp(min, preferred, max)`** for type that scales: `font-size: clamp(1.75rem, 4vw, 2.5rem);`.
- **Responsive images:** `img { max-width: 100%; height: auto; }` so images never overflow. Use `loading="lazy"` for images below the fold, and set `width` and `height` attributes so the page doesn't jump while they load.
- **Touch targets:** tappable things at least about 44×44px, with space between them.

Choose breakpoints where *your content* breaks, not by device names. Resize slowly and add a breakpoint where the layout starts to look wrong.

## Build it

1. **Turn on device mode.** In DevTools, click the phone icon (Ctrl+Shift+M) and pick a narrow device like 360px wide. Set network throttling to "Fast 4G".
2. **Rewrite your layouts mobile-first.** Make the base styles single-column. Move the lesson sidebar layout from lesson 6 into a `@media (min-width: 768px)` block.
3. **Make the header work on a phone.** On narrow screens, let the nav wrap under the site name (`flex-wrap: wrap`). Check every link is easy to tap.
4. **Fluid headings.** Use `clamp()` for `h1` and `h2` sizes.
5. **Test on your real phone.** Run `npx serve site` in a terminal, connect your phone to the same Wi-Fi, and open `http://<your-computer's-IP>:3000`. (Find your IP with `ipconfig`.) Note anything that's hard to read or tap.
6. Commit: `site v1: mobile-first`.

**Adapt it to your business:** open your business page from lesson 5 on your phone. Fix the three worst problems.

## Understand it

1. Why use `min-width` media queries rather than `max-width` ones when working mobile-first?
2. What problem does setting `width` and `height` on an `<img>` solve?
3. How do you decide where to put a breakpoint?

## Verify it

Ask an agent to *"build a pricing table comparing three plans with eight features each"*. Then view it at 360px wide:

- Does it scroll sideways or squash text into unreadable columns?
- Are the buttons big enough to tap?
- Did it use desktop-first `max-width` queries that fight each other?

Fix it mobile-first (for example, stack the plans as cards on phones and show the table only on wide screens). Note what the agent assumed about screen size.

## Ship it

Push. Post a side-by-side screenshot of your site on your phone and on your laptop.

## Exercises

1. **Easy:** Add `loading="lazy"` and `width`/`height` to every image on your site.
2. **Medium:** Run Lighthouse (DevTools → *Lighthouse* → *Mobile*) and fix the top two issues it reports.
3. **Hard:** Make a table that turns into stacked "label: value" cards on phones, using only CSS.
