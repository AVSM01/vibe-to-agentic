# The CSS box model and cascade

> Every element is a box, and every style is a vote. Know how boxes size and how votes are counted.

**Type:** Build
**Prerequisites:** p01-l03
**Time:** ~60 minutes

## The problem

"I set the width to 300px but it's 340px wide." "I changed the colour but nothing happened." "The agent added `!important` everywhere and now nothing can be overridden." These are the two classic CSS confusions: how big a box really is, and which rule wins. Agents hit them too, and their usual fix — piling on more specific selectors and `!important` — makes the stylesheet worse each time. Once you understand both, you can fix the cause in one line.

## The concept


**Explore it:** [interactive explainer](explainer.html). Open the file in your browser, or ask your tutor: "show me the explainer". It is a simplified model, so use it to see the idea, then build the real thing below.
**The box model.** Every element is a rectangular box with four layers:

```mermaid
graph TD
  M["margin: space outside, between boxes"] --> B["border: the edge"]
  B --> P["padding: space inside the edge"]
  P --> C["content: text, images"]
```

By default, `width` sets only the **content** width; padding and border are added on top. So `width: 300px; padding: 16px; border: 4px` gives a 340px-wide box. Almost every modern stylesheet starts with:

```css
*, *::before, *::after { box-sizing: border-box; }
```

Now `width` includes padding and border, so 300px means 300px.

**The cascade.** When several rules set the same property on the same element, the browser picks one by asking, in order:

1. **Importance** — `!important` beats normal rules. (Use it almost never; it starts an arms race.)
2. **Specificity** — a more specific selector wins. Roughly: an `id` beats a `class`, which beats an element name. `#nav a` beats `.nav a` beats `nav a`.
3. **Order** — if specificity ties, the rule that comes later wins.

Some properties also **inherit**: `color`, `font-family` and `line-height` set on `body` flow down to every child, which is why you set them once at the top.

**Units.** `px` is fixed. `rem` is relative to the root font size (usually 16px), so `1.5rem` = 24px and it scales when a user enlarges text. Prefer `rem` for font sizes and spacing.

## Build it

1. Create `site/styles.css` and link it from all three pages: `<link rel="stylesheet" href="styles.css" />`.
2. Add a base layer:
   ```css
   *, *::before, *::after { box-sizing: border-box; }
   :root { --text: #1a1a1a; --muted: #5f6368; --accent: #3355ff; --bg: #fafaf7; --space: 1rem; }
   body { margin: 0; font-family: system-ui, sans-serif; line-height: 1.6; color: var(--text); background: var(--bg); }
   main { max-width: 70ch; margin: 0 auto; padding: calc(var(--space) * 2) var(--space); }
   h1, h2, h3 { line-height: 1.2; }
   a { color: var(--accent); }
   ```
   `--text` and friends are **custom properties** (CSS variables): one place to change your colours later.
3. Open DevTools → *Elements*, select `main`, and look at the box diagram in the *Computed* tab. Change the padding live and watch it update.
4. **Create a cascade conflict on purpose:** add `.lesson-title { color: green; }` and `h1 { color: red; }`, give your lesson `h1` the class, and predict the colour before you reload. Then swap the order and predict again.
5. Commit: `site v1: base styles`.

**Adapt it to your business:** choose three colours and a font for your business (text, background, accent) and write them as custom properties in a `notes/brand.css` file.

## Understand it

1. Without `box-sizing: border-box`, what is the total width of `width: 200px; padding: 10px; border: 2px solid`?
2. Why does `.card h2` beat `h2`, and what would beat `.card h2`?
3. Why is `!important` a bad habit, especially when agents edit your styles?

## Verify it

Give your agent this request: *"The lesson title is still black, make it blue."* (Set it up so a more specific rule is forcing black.) Watch what it does:

- Did it find *why* the title is black (which rule wins, and why)?
- Or did it add `!important` or a longer selector to win the fight?

In DevTools, the *Styles* pane crosses out rules that lost. Use it to find the real cause, and fix that instead.

## Ship it

Push. Post a DevTools screenshot of the box model with one line explaining border-box.

## Exercises

1. **Easy:** Change your accent colour in one place and watch every link update.
2. **Medium:** Make a `.card` class with padding, a border, rounded corners and a subtle shadow, and use it for each phase on `lessons.html`.
3. **Hard:** Write down the specificity of five selectors from a real site's stylesheet and predict which wins in each pair.
