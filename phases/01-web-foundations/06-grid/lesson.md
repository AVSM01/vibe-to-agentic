# Grid

> Flexbox lines things up. Grid lays things out.

**Type:** Build
**Prerequisites:** p01-l05
**Time:** ~60 minutes

## The problem

A lesson page with content on the left and a table of contents on the right, which stacks into one column on a phone. A dashboard of cards that fills the width with as many columns as fit. You *can* build these with nested flexboxes, and agents often do, but the result is deep, fragile nesting. CSS Grid describes two-dimensional layouts directly: rows *and* columns at once.

## The concept


**Explore it:** [interactive explainer](explainer.html). Open the file in your browser, or ask your tutor: "show me the explainer". It is a simplified model, so use it to see the idea, then build the real thing below.
`display: grid` on a container defines **tracks** (columns and rows); children are placed into the cells.

```css
.page {
  display: grid;
  grid-template-columns: 1fr 250px;  /* two columns: flexible, then fixed */
  gap: 2rem;
}
```

- **`fr`** means "a fraction of the leftover space". `1fr 1fr 1fr` is three equal columns.
- **`repeat()`** saves typing: `repeat(3, 1fr)`.
- **`minmax(min, max)`** sets limits on a track: `minmax(200px, 1fr)` is "at least 200px, otherwise share the space".
- **`auto-fit`** makes as many columns as fit: `grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));` — a responsive card grid in one line, with no media queries.
- **Named areas** make page layouts readable:

```css
.page {
  display: grid;
  grid-template-areas:
    "header header"
    "content toc"
    "footer footer";
  grid-template-columns: 1fr 250px;
}
header { grid-area: header; }
```

**Grid or flex?** Use grid when you care about rows and columns together (page layouts, card grids). Use flex when you're lining things up in one direction (a nav bar, buttons in a row). Pages commonly use grid for the big layout and flex inside the pieces.

## Build it

1. **Lesson page layout.** Add a table of contents (`<aside>` with a `<nav>` of links to each `h2`) to `site/lesson.html`. Lay out `main` with grid: content on the left, the table of contents on the right, using `grid-template-areas`.
2. **Card grid.** On `site/lessons.html`, wrap the phase cards in a container with `display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1rem;`. Resize the window and watch the column count change.
3. **Inspect it.** In DevTools → *Elements*, click the `grid` badge next to the container. The overlay shows the tracks and gaps.
4. Commit: `site v1: grid layouts`.

**Adapt it to your business:** lay out a services or products page for your business as an `auto-fit` card grid.

## Understand it

1. What does `1fr` mean, and how is it different from `50%`?
2. What does `repeat(auto-fit, minmax(260px, 1fr))` do as the screen gets narrower?
3. For a nav bar with a logo and four links, would you reach for grid or flex? Why?

## Verify it

Ask an agent to *"make a responsive dashboard layout with a sidebar, a header and a grid of stat cards"*. Review what it produced:

- How many levels of nested containers did it use? Could `grid-template-areas` replace some of them?
- Does the card grid use `auto-fit`/`minmax`, or a stack of media queries for each screen size?
- Open the grid overlay in DevTools. Do the tracks match what the code claims?

Simplify one part of its layout and record the before/after line counts in your commit message.

## Ship it

Push. Post a screenshot with the DevTools grid overlay showing on your lessons page.

## Exercises

1. **Easy:** Play the first ten levels of Grid Garden (cssgridgarden.com).
2. **Medium:** Make one card span two columns with `grid-column: span 2`.
3. **Hard:** Rebuild your lesson page layout so the table of contents moves *above* the content on narrow screens, using only a change to `grid-template-areas` in a media query.
