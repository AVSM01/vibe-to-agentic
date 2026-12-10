# Your agent setup and your first spec

> The spec is the program now. The agent compiles it into code.

**Type:** Build
**Prerequisites:** p00-l03
**Time:** ~90 minutes

## The problem

"Build me a booking app" gets you *a* booking app — the agent's guess at one. It picks the data model, the user roles, what happens when two people book the same slot, and how cancellations work. Each guess is reasonable alone. Together they add up to an app you didn't design and can't explain.

The fix is not a longer prompt. It's a **spec**: a short document that pins down the decisions that matter before any code exists. With a spec, the agent fills in details inside boundaries you set. Without one, it fills in everything.

## The concept


**Explore it:** [interactive explainer](explainer.html). Open the file in your browser, or ask your tutor: "show me the explainer". It is a simplified model, so use it to see the idea, then build the real thing below.
Working with an agent has two layers of instruction:

1. **Project rules** — standing instructions the agent reads every session: what the project is, the stack, conventions, and what it must never do. In Claude Code this is a `CLAUDE.md` file at the root of the repo; other agents use `AGENTS.md`. Keep it short. Every line is read on every turn, so only what always matters belongs there.
2. **The spec** — what to build right now: the problem, who it's for, what's in and out of scope, the data, the flows, the edge cases and how you'll know it works.

A spec is where your judgment lives. The most important line in it is a question: **should this app exist at all?** Some apps are old habits — screens and pipelines built because that's how software used to work — when today a single model call does the job. Asking first saves weeks.

A good spec has these parts (the full template is `templates/prd.md` in the course repo):

| Section | Question it answers |
|---|---|
| Problem | What hurts today, for whom? |
| Should this exist? | Could a simpler tool, or one model call, solve it? |
| Users | Who uses it, and what do they want done? |
| Scope | What's in v1? What's explicitly out? |
| Data | What things exist (users, bookings, lessons) and how do they relate? |
| Flows | Step by step, what does a user do? |
| Edge cases | What happens when things go wrong? |
| Success | How will you check it works? |

You own the top-level decisions — the sections above. The agent fills in the code. Then you check the code against the spec.

## Build it

1. **Install a coding agent.** This course uses Claude Code in VS Code, but any agent that works in your project folder is fine. Open your course repo in VS Code and start the agent there.
2. **Write project rules.** Create `CLAUDE.md` (or `AGENTS.md`) at the repo root with five to ten lines:
   ```markdown
   # Project: my Vibe to Agentic journey
   - I'm learning in public. Explain *why* for every non-obvious choice.
   - Stack: MERN + TypeScript (MongoDB, Express, React/Next.js, Node).
   - Never delete files or rewrite Git history without asking me first.
   - Keep changes small. One change per commit, with a clear message.
   - If something in my request is unclear, ask before building.
   ```
3. **Test that the rules work.** Ask the agent: *"What are the rules for this project?"* It should repeat them back. If it doesn't, check the file name and location.
4. **Write your first spec.** Copy `templates/prd.md` from the course repo into `notes/spec-site-v1.md`. Fill it in for **site v1** — the simple website you'll build in Phase 1 that shows this course's lessons. Keep v1 tiny: a home page, a list of lessons, and a page that shows one lesson.
5. **Interview yourself with the agent.** Ask: *"Read notes/spec-site-v1.md. Ask me the five questions whose answers would most change what gets built. One at a time."* Answer them and update the spec.
6. **Commit both files** with a message explaining why.

**Adapt it to your business:** write a second, one-page spec in `projects/my-business/spec.md` for the smallest useful thing you could build for your chosen business. Answer "should this exist?" honestly — sometimes the answer is "a WhatsApp group and a spreadsheet would do", and that's a great finding.

## Understand it

Answer in `notes/day-003.md`:

1. What belongs in `CLAUDE.md`, and what belongs in a spec? Give one example of each.
2. Why does every line in `CLAUDE.md` have a cost?
3. Which decision in your site v1 spec would you be most upset to see an agent make on its own? Why?

## Verify it

Give the agent your spec and ask it to *plan* — not build — site v1: *"Read notes/spec-site-v1.md and list the files you would create and what each does. Don't write code yet."*

Check the plan against the spec:

- Did it add anything you put under "out of scope"? (Login systems and databases are common additions.)
- Did it skip anything in scope?
- Did it make a decision your spec left open, without telling you?

Write down every mismatch. Each one is either a hole in your spec (fix the spec) or the agent ignoring it (tell it). This loop — spec, plan, check — is how every project in this course runs.

## Ship it

- Push the commit.
- Post: your one-paragraph answer to "should this app exist?" for your business idea. It's a strong post because it shows judgment, not just output.

## Exercises

1. **Easy:** Add three "out of scope" items to your site v1 spec that an eager agent might build anyway.
2. **Medium:** Write five edge cases for a booking flow in your chosen business, such as two people booking the same slot. For each, decide what should happen.
3. **Hard:** Take an app you've vibe-coded before. Write the spec it *should* have had, then list every decision the agent made that your spec now makes differently.
