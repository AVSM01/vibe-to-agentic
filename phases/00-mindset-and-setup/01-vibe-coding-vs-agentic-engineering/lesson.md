# Vibe coding vs agentic engineering

> Agents write the code. You still own what ships.

**Type:** Learn
**Prerequisites:** none
**Time:** ~45 minutes

## The problem

You can already get an AI to build an app. You describe it, the agent writes a few hundred lines, and something appears on the screen. That is vibe coding, and it is a real skill: it lets anyone get from an idea to a working demo.

Then the demo meets real people. A customer pays and the order doesn't show up. A login works on your laptop and fails on a phone. Someone types an apostrophe into a form and the database throws an error. You ask the agent to fix it, it changes six files, and now two other things break. You don't know which change caused what, because you never knew how the pieces fit together.

That gap — between "it works when I try it" and "I know why it works and I can keep it working" — is what this course is about. Closing it is what turns a vibe coder into an agentic engineer.

## The concept


**Explore it:** [interactive explainer](explainer.html). Open the file in your browser, or ask your tutor: "show me the explainer". It is a simplified model, so use it to see the idea, then build the real thing below.
Think of two ways of using the same agent.

| | Vibe coding | Agentic engineering |
|---|---|---|
| Goal | Get something working | Ship something that stays working |
| Who decides what to build | The agent, from a vague prompt | You, in a written spec |
| How output is judged | "It ran" | Tests, review, and your own understanding |
| When it breaks | Ask the agent again and hope | Find the cause, then fix it |
| What raises | The floor: anyone can build | The ceiling: quality at speed |

Andrej Karpathy, who coined "vibe coding", has described the next step as agentic engineering: you keep the quality bar of professional software while agents do most of the typing. The split of work looks like this:

- **The agent's job:** recall syntax, write boilerplate, try options fast, fill in the details of a plan.
- **Your job:** decide what should exist, write the spec, own the architecture, judge taste, and verify everything the agent produces.

The line between those two jobs is the most important idea in this course. **You can hand off the typing. You can't hand off the understanding.** You don't need to remember whether a method is called `keepdim` or `keep_dims`. You do need to know what the code is doing to your data, because the agent will sometimes do something confidently wrong, and only understanding lets you catch it.

A useful picture: treat the agent as a very fast, very well-read intern. It knows every API by heart. It also makes mistakes a junior human wouldn't, like matching two customer records by email address when emails can differ between systems. An intern's work gets reviewed. So does an agent's.

## Build it

You won't write code in this lesson. You'll write the two documents that every later lesson builds on.

1. **Create a folder for the course.** Call it `vibe-to-agentic-journey` (or anything you like). Inside it, create a file called `WHY.md`.
2. **Write your why.** In `WHY.md`, answer in your own words, three to five sentences each:
   - Why are you doing this, and why now?
   - What will you be able to do in 12–16 months that you can't do today?
   - What business or industry do you want to build for? (The course's own project is the Vibe to Agentic platform. You'll also build for a business of your choice: a clinic, a salon, a gym, a shop, anything.)
3. **List your current tools.** Under a heading `## What I use today`, list every AI tool, editor and service you already use, and one thing each is good and bad at.
4. **Draft your Day 1 post.** Under `## Day 1 post`, write two or three sentences for X or LinkedIn: who you are, where you're starting from, and what you're building toward. Keep it honest — "no CS degree, learning in public" is a stronger hook than pretending to be an expert.

**Adapt it to your business:** if you already have a business idea, add a `## My business` section: who the customers are, what they struggle with today, and how they handle it now.

## Understand it

Answer these in `WHY.md` under `## Checkpoints`, without asking an AI. Then compare your answers with an AI's and note where they differ.

1. Give one example from your own past projects where "it ran" was not the same as "it works". What would have caught the problem earlier?
2. In your own words: what's the difference between outsourcing typing and outsourcing understanding?
3. Name one thing you will never hand to an agent without checking. Why that one?

## Verify it

Agents are confident even when they're wrong. Practise noticing that now.

Ask any AI tool: *"Write a function that finds a customer's past orders using their email address."* Read the answer and ask yourself:

- What happens if the customer changed their email?
- What if the same person used two different emails?
- What would be a safer thing to match on?

Write down what the agent assumed without telling you. This habit — reading output for hidden assumptions — is the core skill of the whole course.

## Ship it

- Commit `WHY.md` somewhere safe. You'll put it in Git in lesson 3; for now, a saved file is enough.
- Post your Day 1 post on X or LinkedIn. One honest post today beats a perfect post next month.

## Exercises

1. **Easy:** Rewrite the table in "The concept" in your own words, adding one row of your own.
2. **Medium:** Pick an app you use every day. List three things you'd need to understand to keep it running if you'd built it with an agent.
3. **Hard:** Find a past AI-generated project of yours. Without running it, write down what you think each file does. Then run it and check how many you got right.
