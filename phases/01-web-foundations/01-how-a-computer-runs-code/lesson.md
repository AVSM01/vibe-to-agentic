# How a computer runs code

> Code is instructions; memory is where the work happens; storage is where it waits.

**Type:** Learn
**Prerequisites:** p00-l04
**Time:** ~45 minutes

## The problem

An agent tells you "the build ran out of memory", or "this loop is O(n²) and will be slow with 100,000 records", or "the file is cached, so the change didn't show". If you have no picture of what's happening inside the machine, these sound like spells. You can't judge whether the agent's fix makes sense, so you accept whatever it tries next.

You don't need a CS degree to supervise this. You need a working model of four parts.

## The concept


**Explore it:** [interactive explainer](explainer.html). Open the file in your browser, or ask your tutor: "show me the explainer". It is a simplified model, so use it to see the idea, then build the real thing below.
```mermaid
graph LR
  S["Storage (SSD)<br/>slow, permanent, huge"] -->|load| M["Memory (RAM)<br/>fast, temporary, limited"]
  M -->|instructions + data| C["CPU<br/>does one tiny step at a time, billions per second"]
  C -->|results| M
  M -->|save| S
  N["Network<br/>slowest of all"] <--> M
```

- **CPU** — follows instructions: add these numbers, compare these values, jump to that step. Each step is tiny; it does billions per second.
- **Memory (RAM)** — the workbench. A running program's code and data must be here. Fast, but limited (8–32 GB on most laptops) and wiped when the power goes off. "Out of memory" means the workbench is full.
- **Storage (SSD)** — the warehouse. Files live here permanently. Much slower than RAM, so programs load what they need into memory first.
- **Network** — other computers. Slower again, by a lot. That's why a page waits on a server, and why caching (keeping a copy closer) matters.

Rough speeds tell the story. If reading from RAM took one second, a read from an SSD would take about a quarter of an hour, and a request to a server on the other side of the world would take over two weeks. Most "why is this slow?" questions come down to doing slow things too often.

**A program** is a file of instructions. When you run it, the operating system loads it into memory and the CPU steps through it. JavaScript and TypeScript are run by a **runtime** — Node.js on servers and your machine, the browser's engine in web pages — which turns your code into CPU instructions as it goes.

**Your GPU** (like an RTX card) is a second processor built for doing thousands of simple maths operations at once. That's why it matters for AI in Track 2, and not much for a website.

## Build it

1. **Look inside your own machine.** Open Task Manager (Ctrl+Shift+Esc) → *Performance*. Note your CPU cores, RAM size and how much RAM is in use right now.
2. **Watch a program use memory.** In your course folder, create `notes/memory.js`:
   ```js
   const items = [];
   for (let i = 0; i < 5_000_000; i++) items.push({ id: i, name: "item " + i });
   console.log("made", items.length, "objects");
   console.log("memory used (MB):", Math.round(process.memoryUsage().heapUsed / 1e6));
   ```
   Run it with `node notes/memory.js`. Then change `5_000_000` to `20_000_000` and run it again. Watch the number grow, and the time it takes.
3. **Feel the speed gap.** Time reading from memory versus disk:
   ```js
   const fs = require("fs");
   fs.writeFileSync("notes/big.txt", "x".repeat(50_000_000));
   console.time("disk"); fs.readFileSync("notes/big.txt"); console.timeEnd("disk");
   const s = "x".repeat(50_000_000);
   console.time("memory"); s.slice(0); console.timeEnd("memory");
   ```
   Delete `notes/big.txt` afterwards.

**Adapt it to your business:** estimate how many records your business app would hold in a year (customers, bookings, orders). Write it down. You'll use this number when you choose databases and when you check whether an agent's code will stay fast.

## Understand it

1. Why does a program have to be loaded into memory before it can run?
2. Your laptop has 16 GB of RAM and a 512 GB SSD. Why can't a program just use the SSD as memory and never run out?
3. Where does Node.js fit between your TypeScript code and the CPU?

## Verify it

Ask your agent: *"Write code that loads all customer orders and finds the ones from today."* Look for the hidden cost:

- Does it load *every* order into memory to find today's? With 10 records that's fine; with 10 million it isn't.
- Would asking the database for only today's orders be better? (You'll learn how in Phase 5.)

Write one sentence on where the agent's approach would break as your data grows.

## Ship it

Post your Task Manager numbers and the memory experiment result, with one line on what surprised you.

## Exercises

1. **Easy:** Explain CPU, RAM, storage and network using a kitchen as the analogy.
2. **Medium:** Change the memory script to create objects in batches and drop each batch after use. Measure the difference.
3. **Hard:** Find out what "cache" means at three levels: CPU cache, browser cache and a CDN. Write one paragraph on what they have in common.
