# Flexbox

> Flexbox lines things up in one direction and shares out the leftover space.

**Type:** Build
**Prerequisites:** p01-l04
**Time:** ~60 minutes

## The problem

A header with a logo on the left and links on the right. A row of buttons that should wrap on a phone. A card whose footer should sit at the bottom however long the text is. Before flexbox these needed floats, hacks and magic numbers. Agents still sometimes produce those hacks, or add `margin-left: 437px` to push something into place. With flexbox's model in your head, each of these is two or three lines you can read and trust.

## The concept


**Explore it:** [interactive explainer](explainer.html). Open the file in your browser, or ask your tutor: "show me the explainer". It is a simplified model, so use it to see the idea, then build the real thing below.
Put `display: flex` on a **container** and its direct children become **items** laid out along a **main axis**.

```mermaid
graph LR
  subgraph container["display: flex (flex-direction: row)"]
    A[item] --- B[item] --- C[item]
  end
```

- `flex-direction` sets the main axis: `row` (left to right, the default) or `column` (top to bottom). The **cross axis** is the other direction.
- `justify-content` places items along the **main** axis: `flex-start`, `center`, `space-between` (push to the edges), `space-around`.
- `align-items` places items along the **cross** axis: `stretch` (the default), `center`, `flex-start`, `flex-end`.
- `gap` puts space between items. Use it instead of margins on the items.
- `flex-wrap: wrap` lets items flow onto a new line when they run out of room.

Items share the **leftover space** through `flex: grow shrink basis`:

- `flex: 1` → "grow to fill the space, share equally with other `flex: 1` items".
- `flex: 0 0 200px` → "be exactly 200px, never grow or shrink".
- `margin-left: auto` on one item soaks up all the free space before it — the cleanest way to push something to the far end.

The question to ask every time: **which direction am I lining things up in, and what should happen to the leftover space?**

## Build it

1. **Header.** In `site/styles.css`:
   ```css
   header { display: flex; align-items: center; gap: 1rem; padding: 1rem; border-bottom: 1px solid #e5e5e5; }
   header nav { margin-left: auto; display: flex; gap: 1rem; }
   ```
   The site name stays left, the nav is pushed right.
2. **Lesson navigation.** At the bottom of `lesson.html`, add a `nav` with "← Previous" and "Next →" links. Style it with `display: flex; justify-content: space-between;`.
3. **Cards with footers at the bottom.** Make each phase card on `lessons.html` a column flex container (`display: flex; flex-direction: column;`) and give its last element `margin-top: auto`. Now card footers line up even when the content lengths differ.
4. **Wrap.** Add a row of topic tags under each lesson title, using `display: flex; flex-wrap: wrap; gap: .5rem;`. Shrink the window and watch them wrap.
5. Commit: `site v1: flexbox layout`.

**Adapt it to your business:** build your business's header (logo, three links, a call-to-action button) with flexbox in `projects/my-business/index.html`.

## Understand it

1. With `flex-direction: column`, which property centres items horizontally: `justify-content` or `align-items`? Why?
2. What does `margin-left: auto` do inside a flex container?
3. Why use `gap` instead of putting margins on each item?

## Verify it

Ask your agent to *"centre the login box on the page"*. Then check its answer:

- Is it flexbox (or grid) on the parent, with the axes used correctly?
- Or is it fixed pixel margins, absolute positioning with magic numbers, or a `transform` hack that breaks when the content changes?

Resize the window and change the login box's text length. If it stops being centred, the solution was fragile. Rewrite it with flexbox and explain the fix in a commit message.

## Ship it

Push. Post a short screen recording of the tags wrapping as you resize the window.

## Exercises

1. **Easy:** Play the first ten levels of Flexbox Froggy (flexboxfroggy.com).
2. **Medium:** Build a three-column pricing row that becomes a single column under 600px wide, using only flexbox and `flex-wrap`.
3. **Hard:** Explain, with an example, how `flex-shrink` decides which item gets squeezed first when there isn't enough room.
