# Taste: why some products feel premium

> Taste is a set of small decisions you can name, copy and practise.

**Type:** Learn
**Prerequisites:** p01-l08
**Time:** ~60 minutes

## The problem

Agents can produce a working page in seconds. They can't tell you whether it feels cheap. Taste — judgment about what looks and reads right — stays a human job, and it's a big part of why one product feels trustworthy and another doesn't. "Taste" sounds mysterious, but most of it comes down to a few concrete decisions that well-crafted products make consistently. Once you can name them, you can direct an agent precisely instead of saying "make it look better".

## The concept


**Explore it:** [interactive explainer](explainer.html). Open the file in your browser, or ask your tutor: "show me the explainer". It is a simplified model, so use it to see the idea, then build the real thing below.
Study products known for craft (Linear, Stripe, Vercel, Apple) and the same decisions keep showing up:

| Decision | What crafted products do | What generic pages do |
|---|---|---|
| **Spacing** | A small scale (4, 8, 12, 16, 24, 32, 48…) used everywhere; generous whitespace | Random gaps; everything crammed |
| **Type** | One or two typefaces, a clear size scale, comfortable line length (~60–75 characters) | Many sizes and weights fighting |
| **Hierarchy** | One obvious thing to look at first on each screen | Everything bold, everything shouting |
| **Colour** | Mostly neutral, one accent used sparingly and with meaning | Many bright colours, gradients everywhere |
| **Alignment** | Everything lines up to a grid | Things almost line up |
| **Copy** | Short, specific, plain words | Vague slogans ("Unlock your potential") |
| **Motion** | Quick, purposeful, consistent | Bouncy animations on everything — or none at all |
| **Details** | Real states: hover, focus, empty, loading, error | Only the happy path |

You'll recognise the generic column — it's also what many AI-generated pages look like: centred hero, purple gradient, three feature cards with emoji icons, vague copy. Avoiding that default is part of taste now.

**The practice loop:** collect examples, name the decision behind each, copy the decision (not the design), and judge your own page against it.

## Build it

1. **Collect.** Take screenshots of five screens you think feel premium and five that feel cheap. Save them in `notes/taste/`.
2. **Name the decisions.** For each screenshot, write one line per row of the table above. Be specific: "body text is 17px with 1.6 line height and lines stop at ~70 characters", not "nice font".
3. **Set your scales.** In `site/styles.css`, define a spacing scale and a type scale as custom properties:
   ```css
   :root {
     --s-1: .25rem; --s-2: .5rem; --s-3: .75rem; --s-4: 1rem; --s-6: 1.5rem; --s-8: 2rem; --s-12: 3rem;
     --t-sm: .875rem; --t-base: 1.0625rem; --t-lg: 1.25rem; --t-xl: clamp(1.75rem, 4vw, 2.5rem);
   }
   ```
   Replace every hard-coded margin, padding and font size on your site with these.
4. **Apply three decisions** from your notes to site v1. For example: limit line length, use one accent colour only for links and the primary action, and design an empty state for a phase with no lessons yet.
5. **Before and after.** Take screenshots of the same page before and after.
6. Commit: `site v1: taste pass`.

**Adapt it to your business:** find two competitors in your business's industry. Which feels more trustworthy? Name three decisions that create that feeling.

## Understand it

1. Pick one premium screen from your collection. What is the single thing it wants you to look at first, and how does it make that happen?
2. Why does a consistent spacing scale make a page feel calmer even if nobody notices it?
3. Why is "make it look better" a weak instruction for an agent, and what would you say instead?

## Verify it

Ask an agent to *"design a landing page for an online course"*. Compare its result against the generic column of the table:

- How many of the generic patterns did it use?
- Rewrite your request using named decisions ("one accent colour used only for the primary action; body text 17px, max 70 characters per line; no gradients; copy under 12 words per heading") and ask again.

Compare the two results side by side. The difference is your taste, expressed in words an agent can follow.

## Ship it

Push. Post your before/after screenshots with the three decisions you applied. This kind of post teaches people something concrete.

## Exercises

1. **Easy:** Rewrite your site's headline and intro using shorter, more specific words.
2. **Medium:** Design hover, focus, loading and empty states for your lesson list.
3. **Hard:** Recreate the *layout decisions* (not the brand) of one premium page you admire for your own content, then list what you'd change to make it yours.
