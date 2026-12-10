# HTML as meaning

> HTML says what content *is*. CSS says how it looks. Keep them apart.

**Type:** Build
**Prerequisites:** p01-l02
**Time:** ~60 minutes

## The problem

Agents often produce pages made of nothing but `<div>`s styled to look like buttons, headings and lists. It looks fine. But a screen reader can't tell a heading from a paragraph, a keyboard user can't reach the fake button, search engines can't tell your main content from your footer, and the next agent that edits the page has no structure to hold on to.

HTML elements carry meaning that browsers, assistive tech, search engines and agents all rely on. Choosing them well is cheap. Fixing a page built without them is not.

## The concept


**Explore it:** [interactive explainer](explainer.html). Open the file in your browser, or ask your tutor: "show me the explainer". It is a simplified model, so use it to see the idea, then build the real thing below.
An HTML document is a tree of **elements**. Each element is a tag that describes a role:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Vibe to Agentic</title>
  </head>
  <body>
    <header>…site name, navigation…</header>
    <main>
      <h1>Phase 1: How computers and the web work</h1>
      <article>…one lesson…</article>
    </main>
    <footer>…licence, links…</footer>
  </body>
</html>
```

The rule: **pick the element by meaning, then style it however you like.**

| You have… | Use | Not |
|---|---|---|
| The main topic of the page | `<h1>` (one per page), then `<h2>`, `<h3>` in order | a big bold `<div>` |
| Something you click to *do* an action | `<button>` | a `<div onclick>` |
| Something you click to *go* somewhere | `<a href>` | a `<button>` that changes the URL |
| A list of items | `<ul>`/`<ol>` with `<li>` | divs with bullet characters |
| Site navigation | `<nav>` | an unlabelled div |
| The page's main content | `<main>` (once) | a div with id="content" |
| A self-contained piece (a lesson, a post) | `<article>` | a div |
| A form field | `<label>` + `<input>` | an input with only a placeholder |

Real buttons and links come with keyboard support, focus and screen-reader announcements built in. Fake ones need all of that rebuilt by hand, and agents usually forget.

The `<head>` holds information *about* the page: the title shown in the tab and in search results, the character set, and the `viewport` line that makes phones render at the right size.

## Build it

You're starting **site v1**: a plain website that shows this course's lessons. No frameworks yet.

1. In your course repo, create `site/index.html` with a proper skeleton (the example above): `header` with the site name and a `nav`, a `main` with an `h1` and a short intro, and a `footer`.
2. Create `site/lessons.html`: an `h1`, then an `h2` per phase and an ordered list (`<ol>`) of lesson titles under each, each one a link.
3. Create `site/lesson.html`: an `article` with the lesson title as `h1` and `h2`s for the seven lesson sections (The problem, The concept, …). Put placeholder text in each.
4. Open each file in the browser by double-clicking it. It will look plain — that's correct. You'll style it in the next lessons.
5. Commit: `site v1: page structure`.

**Adapt it to your business:** sketch the HTML outline (headings and landmarks only) for your business's home page. What's the one `h1`? Which sections are `h2`s?

## Understand it

1. Why should there be only one `<main>` and usually one `<h1>` per page?
2. When do you use `<a>` and when do you use `<button>`?
3. What does the viewport `<meta>` line do, and what happens on a phone without it?

## Verify it

Ask an agent to *"make a pricing section with three plans and a sign-up button for each"*. Then review the HTML it writes:

- Are headings real heading elements, in order, without skipping levels?
- Are the sign-up controls real `<button>`s or `<a>` links?
- Is any text only an image, with no `alt` text?

In Chrome DevTools → *Elements*, check the tree. Better still, press Tab through the page — every interactive thing should receive focus in a sensible order. List what you had to fix.

## Ship it

Commit and push. Post a before/after of a div-only snippet and your semantic version, with one line on why it matters.

## Exercises

1. **Easy:** Mark up a recipe (title, ingredients, steps) using only semantic elements.
2. **Medium:** Run your page through the W3C validator (validator.w3.org) and fix every error.
3. **Hard:** Use Chrome DevTools → *Accessibility* pane to inspect the accessibility tree of your page. Compare it with a div-only version of the same page.
