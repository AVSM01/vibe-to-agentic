# JavaScript values, functions and the DOM

> The page is a tree of objects. JavaScript reads and changes that tree.

**Type:** Build
**Prerequisites:** p01-l09
**Time:** ~75 minutes

## The problem

Agents write JavaScript in bulk. Most of it is fine, but the bugs that slip through come from a few ideas that trip everyone up: a value that changed when you didn't expect it, a function that ran at the wrong time, an element that didn't exist yet when code tried to use it. You don't need to memorise syntax. You need to know what values are, what functions are, and how code reaches into the page — then you can read agent code and spot those bugs.

## The concept


**Explore it:** [interactive explainer](explainer.html). Open the file in your browser, or ask your tutor: "show me the explainer". It is a simplified model, so use it to see the idea, then build the real thing below.
**Values.** Everything in JavaScript is a value:

- **Primitives:** `string` ("hi"), `number` (42), `boolean` (true/false), `null`, `undefined`. They're copied when assigned.
- **Objects:** `{ title: "Grid" }`, arrays `[1, 2, 3]`, functions. A variable holds a **reference** to an object, not a copy.

```js
const a = { done: false };
const b = a;      // b points to the SAME object
b.done = true;
console.log(a.done); // true — surprise, if you thought b was a copy
```

This one idea explains many "why did my data change?" bugs. Copy objects explicitly when you need a copy: `const c = { ...a }` (a shallow copy) or `structuredClone(a)` (deep).

**`const` and `let`.** `const` means the *variable* can't be reassigned — the object it points to can still change. Use `const` by default, `let` when you'll reassign, and never `var` (an old style with confusing scope rules).

**Functions** are values you can call, pass around and return:

```js
const lessonUrl = (id) => `lesson.html?id=${id}`;
const ids = ["p01-l01", "p01-l02"];
const urls = ids.map(lessonUrl); // pass the function itself, without calling it
```

**The DOM** (Document Object Model) is the browser's live object tree of your HTML. JavaScript reads and changes it:

```js
const btn = document.querySelector("#theme-toggle"); // find an element
btn.textContent = "Dark mode";                        // change its text
document.documentElement.classList.toggle("dark");   // add or remove a class
```

Two rules prevent most DOM bugs:

1. Code can only find elements that already exist. Put `<script type="module" src="app.js"></script>` at the end of `<body>`, or use `type="module"` (modules wait until the HTML is parsed).
2. Change **classes**, not inline styles. Let CSS decide the look; let JS decide the state.

## Build it

Add a dark-mode toggle to site v1.

1. Add a button to the header: `<button id="theme-toggle" type="button">Dark mode</button>`.
2. In `site/styles.css`, define dark colours by overriding your custom properties:
   ```css
   :root.dark { --text: #ececec; --muted: #a0a0a0; --bg: #111214; --accent: #8fa2ff; }
   ```
3. Create `site/app.js` and load it with `<script type="module" src="app.js"></script>` at the end of `<body>` on every page.
4. In `app.js`, write two small functions: `applyTheme(theme)` that sets or removes the `dark` class and updates the button text, and `toggleTheme()` that flips the theme and saves it with `localStorage.setItem("theme", …)`. On load, read the saved theme (falling back to the system preference from `matchMedia("(prefers-color-scheme: dark)")`) and apply it.
5. Open the browser console (F12 → *Console*) and type `document.querySelector("h1")` to see the live object. Change its `textContent` from the console.
6. Commit: `site v1: dark mode`.

**Adapt it to your business:** add one small interaction to your business page — for example, a "show opening hours" button that reveals a hidden section.

## Understand it

1. In the `a`/`b` example, why did changing `b` change `a`? How would you avoid it?
2. What's the difference between `const` and "this value can never change"?
3. Why does `document.querySelector("#theme-toggle")` return `null` if the script runs in the `<head>` without `type="module"`?

## Verify it

Ask your agent to *"add a feature that lets users mark lessons as done and shows a progress count"*. Review the code for the classic bugs:

- Does it change an object or array that's shared elsewhere when it meant to make a copy?
- Does it query elements before they exist?
- Does it set inline styles where a class would do?
- Does progress survive a page reload (and did you ask for that)?

Write down each issue you found and whether it was a real bug or just style.

## Ship it

Push. Post a short clip of your dark-mode toggle, plus the reference-vs-copy example in your own words.

## Exercises

1. **Easy:** Use `Array.prototype.map` and `filter` in the console to get the titles of lessons longer than 60 minutes from a small array you write.
2. **Medium:** Make the dark-mode button announce its state to screen readers with `aria-pressed`.
3. **Hard:** Write a function that deep-copies a nested lesson object without `structuredClone`, then explain why `{ ...obj }` isn't enough.
