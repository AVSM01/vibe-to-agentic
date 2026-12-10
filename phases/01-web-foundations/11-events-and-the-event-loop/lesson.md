# Events and the event loop

> JavaScript does one thing at a time — and never waits. It leaves a note and moves on.

**Type:** Build
**Prerequisites:** p01-l10
**Time:** ~75 minutes

## The problem

"The button works the second time but not the first." "The log prints in the wrong order." "The page freezes while this loop runs." "A click handler fires twice." These bugs all come from not knowing *when* JavaScript code runs. Agents produce them often, especially in code with timers, network requests and event listeners. The fix is a mental model of the event loop, which also sets you up for async code in lesson 13 and for Node.js servers in Phase 5.

## The concept


**Explore it:** [interactive explainer](explainer.html). Open the file in your browser, or ask your tutor: "show me the explainer". It is a simplified model, so use it to see the idea, then build the real thing below.
JavaScript runs on **one thread**: one line at a time, one task at a time. If a task takes three seconds, the page is frozen for three seconds — no clicks, no scrolling, no painting.

So how does it handle clicks, timers and network requests without blocking? It **hands the waiting to the browser** and gets a callback later:

```mermaid
graph LR
  S["Call stack<br/>(running now)"] -->|"setTimeout, fetch, addEventListener"| W["Browser APIs<br/>(waiting: timers, network, clicks)"]
  W -->|"done: queue the callback"| Q["Task queue"]
  Q -->|"stack empty? run next"| S
```

1. Your code runs to the end on the **call stack**.
2. Things that wait (a timer, a network request, a click listener) are handed to the **browser**, which waits for you.
3. When one is ready, its callback goes into a **queue**.
4. The **event loop** takes the next callback from the queue *only when the stack is empty*.

```js
console.log("1");
setTimeout(() => console.log("3"), 0);
console.log("2");
// prints 1, 2, 3 — even with a 0ms timer, the callback waits for the stack to empty
```

(Promises use a separate, higher-priority queue called the microtask queue — their callbacks run before the next timer. You'll use that in lesson 13.)

**Events.** `element.addEventListener("click", handler)` registers a function for the browser to call later. Events **bubble**: a click on a link inside a list also reaches the list and the page. That allows **event delegation** — one listener on a parent handles clicks for all its children, even ones added later.

## Build it

Add keyboard shortcuts for lesson navigation to site v1.

1. **Predict, then run.** In the console, run the 1-2-3 example above, then a version with a `Promise.resolve().then(() => console.log("promise"))` added. Predict the order before each run.
2. **Feel a frozen page.** In the console, run `const end = Date.now() + 3000; while (Date.now() < end) {}` and try to scroll. That's a blocked event loop.
3. **Keyboard shortcuts.** In `site/app.js`, listen for `keydown` on `document`. When the key is `j`, go to the next lesson; when it's `k`, the previous one (read the URLs from the Previous/Next links you added in lesson 5). Ignore the keys while the user is typing in an input (check `event.target`).
4. **Event delegation.** On `lessons.html`, put one `click` listener on the list container and use `event.target.closest("a")` to log which lesson was clicked.
5. Commit: `site v1: keyboard shortcuts`.

**Adapt it to your business:** think of one action your business's users repeat often. Would a shortcut or a single delegated listener help? Note it for later.

## Understand it

1. Why does a `setTimeout(fn, 0)` callback run after the code that follows it?
2. What happens to clicks and scrolling while a long loop is running?
3. Why is one listener on a parent (delegation) better than one listener per child when the list can grow?

## Verify it

Ask an agent: *"Show a 'Saved!' message for 2 seconds whenever the user clicks Save."* Then click Save three times quickly. Check:

- Does the message disappear early or flicker because old timers are still running? (A good version clears the previous timer.)
- Does it add a new event listener every time something renders, so one click fires many handlers?

If you find either bug, fix it and write one sentence explaining it in terms of the event loop.

## Ship it

Push. Post the 1-2-3 puzzle as a question ("what order does this print?") and the answer in a reply. Puzzles get engagement.

## Exercises

1. **Easy:** Predict the output order of a snippet mixing `console.log`, `setTimeout` and `Promise.resolve().then`, then check.
2. **Medium:** Break the frozen-page loop into chunks using `setTimeout` so the page stays responsive while it works.
3. **Hard:** Explain the difference between the task queue and the microtask queue, and write an example where the difference changes what the user sees.
