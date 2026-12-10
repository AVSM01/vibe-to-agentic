# Accessibility basics

> If someone can't use it, it doesn't work — for them, and often for search engines and agents too.

**Type:** Build
**Prerequisites:** p01-l07
**Time:** ~60 minutes

## The problem

Many people use the web without a mouse, without perfect eyesight, or with a screen reader. Many more are temporarily limited: bright sunlight on a phone, a broken trackpad, one hand holding a child. Pages built without this in mind lock them out. Agent-generated UIs often fail here quietly: low-contrast grey text, icon-only buttons with no label, focus outlines removed because they "looked ugly", forms whose fields have no labels.

The good news: most accessibility comes free from the semantic HTML you learned in lesson 3, plus a handful of habits.

## The concept


**Explore it:** [interactive explainer](explainer.html). Open the file in your browser, or ask your tutor: "show me the explainer". It is a simplified model, so use it to see the idea, then build the real thing below.
**WCAG** (Web Content Accessibility Guidelines) is the standard. Four principles cover it — content must be:

| Principle | Means | Common fixes |
|---|---|---|
| Perceivable | People can see or hear it | Text alternatives (`alt`), enough colour contrast, captions |
| Operable | People can use it with any input | Everything works with a keyboard, visible focus, no traps |
| Understandable | People can follow it | Clear labels, helpful error messages, predictable navigation |
| Robust | Tools can read it | Valid, semantic HTML; ARIA only when HTML can't express it |

The habits that matter most:

- **Keyboard:** every interactive element can be reached with Tab and used with Enter or Space. The focus outline stays visible (style it, don't remove it).
- **Contrast:** body text needs a contrast ratio of at least 4.5:1 against its background. Light grey on white usually fails.
- **Labels:** every input has a `<label>`. Icon-only buttons get an accessible name: `<button aria-label="Close menu">`.
- **Images:** meaningful images get `alt` text that says what they show; decorative ones get `alt=""` so screen readers skip them.
- **Language and headings:** `<html lang="en">` and a logical heading outline help screen readers navigate.
- **Motion:** respect `prefers-reduced-motion` (you'll use this heavily in Phase 3).

**The first rule of ARIA:** don't use ARIA if a native HTML element does the job. A real `<button>` beats `<div role="button" tabindex="0">` every time.

## Build it

1. **Keyboard-only walkthrough.** Put your mouse away. On your site v1, press Tab through every page. Can you see where focus is at all times? Can you reach and use every link? Write down each problem.
2. **Focus style.** Make focus obvious and on-brand:
   ```css
   :focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; }
   ```
3. **Skip link.** Add a "Skip to content" link as the first item in `<body>` that jumps to `<main id="content">`. Hide it until focused.
4. **Contrast.** In DevTools, inspect your muted text colour: the colour picker shows its contrast ratio. Fix anything under 4.5:1.
5. **Screen reader test.** On Windows, turn on Narrator (Ctrl+Win+Enter) and listen to one page. Turn it off the same way. Note anything confusing.
6. **Automated check.** Run Lighthouse → *Accessibility*. Fix everything it flags.
7. Commit: `site v1: accessibility pass`.

**Adapt it to your business:** run the keyboard walkthrough on your business page. If your customers include older people, check text size and contrast twice.

## Understand it

1. Why is removing focus outlines (`outline: none`) harmful?
2. When should an image have `alt=""`?
3. Why is a native `<button>` better than a `<div>` with ARIA attributes?

## Verify it

Ask an agent to *"build a modal dialog for signing up to the newsletter"*. Then test it without a mouse:

- When it opens, does focus move into it?
- Can you close it with Escape, and does focus return to the button that opened it?
- Can Tab escape into the page behind it while it's open?
- Does the close button have an accessible name?

Most first attempts fail at least one of these. (The native `<dialog>` element handles much of this for you — check whether the agent used it.) List the failures and fix them.

## Ship it

Push. Post your Lighthouse accessibility score before and after, with the one fix that surprised you most.

## Exercises

1. **Easy:** Add meaningful `alt` text to every image on your site, and `alt=""` to decorative ones.
2. **Medium:** Build an accessible accordion for the lesson FAQ using `<details>` and `<summary>`, and test it with the keyboard.
3. **Hard:** Use a screen reader to complete a task on a real website you use (like booking or paying). Write up every barrier you hit.
