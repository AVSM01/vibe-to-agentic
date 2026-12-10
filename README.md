# Vibe to Agentic

**A course I'm taking in public, with an AI tutor.** From vibe coder to agentic full stack engineer in about 16 months: design, build, verify and ship real software with AI agents, and understand every line of it.

You can take it the same way. The lessons are plain files in this repo, and four skills turn your own AI agent (Claude Code, Codex, Cursor, Claude, and others) into the tutor.

## Who it's for

- You can get an app working by prompting, but you get stuck when it breaks.
- You want to understand what the agent wrote, review it, and direct it, not just accept it.
- You want to build for a real business in any industry: your own idea, a client, or the shop down the road.

The rules of the course:

- **Outsource syntax, never understanding.** You explain every line you ship.
- **Spec first.** Agents are interns: fast, eager, and in need of review.
- **Taste matters.** Working isn't the same as good.
- **Ship every lesson, and build in public.**
- **Stop researching, build.**

## Start

```bash
npx skills add AVSM01/vibe-to-agentic
```

Then, in your project folder, ask your agent to start (in Claude Code: `/vta-start`; elsewhere: "Use vta-start to set up my plan").

| Skill | What it does |
|---|---|
| `vta-start` | Interviews you (why, time, stack, business), runs a 6-question placement, picks your tracks and writes `VTA-LEARNING.md`, your plan. |
| `vta-learn` | Teaches one lesson per session, with quiz questions before, during and after, adapts the build to your stack and business, and logs progress. Also teaches the Track 2 sessions. |
| `vta-check` | A 10-question check on a finished phase or track. Lessons you miss go to your review queue. |
| `vta-review` | A weekly review: an honest grade, one thing to fix, next week's plan, and a post idea. |

Your progress lives in `VTA-LEARNING.md` in your folder, so you need an agent that can read and write files. In a plain chat with no folder, the skills will tell you progress can't be saved.

## The core: 12 phases

Every phase builds the course platform itself, step by step, and every lesson ends with "Adapt it to your business".

| Phase | Title | When | Ships |
|---|---|---|---|
| 0 | Mindset and setup | Week 1 | Course repo and Day 1 post |
| 1 | How computers and the web work, plus taste | Months 1–2 | Site v1 |
| 2 | Frontend engineering | Months 2–4 | Site v2 in Next.js on Vercel |
| 3 | Motion, interaction and 3D | Months 3–4 | Site v3: animated lessons, interactive diagrams, a 3D hero |
| 4 | Agentic development workflow | Month 4 | Your own agent setup and skills |
| 5 | Backend with MERN | Months 4–6 | Platform API: users, progress, content |
| 6 | Spec-first full stack and launch | Months 6–7 | Platform live as a SaaS with real learners; your own business app live |
| 7 | Quality bar | Months 7–8 | A security audit of your own app |
| 8 | LLM layer and generative UI | Months 8–9 | 'Ask the course' tutor on the platform; PDF extractor exercise |
| 9 | Agentic core and agent-native infrastructure | Months 9–10 | A platform agent that takes actions |
| 10 | Production and DevOps core | Months 10–11 | Zero-downtime deploys with monitoring |
| 11 | Harness engineering | Months 11–12 | Your own agent harness: the vta-learn tutor rebuilt as one |

Phases 0, 1 and 2 are written, each lesson with an interactive animated explainer. Later phases are being written in public as I reach them; until then `vta-learn` runs tutor-led sessions from each phase's topic list in `curriculum.json`.

## Tracks

| Track | When | Ships |
|---|---|---|
| Python | Month 1, evenings | Enough Python for Track 2 and AI tools |
| Track 2: how AI works | Month 1, evenings, ongoing | Understanding of what runs inside the models you build with |
| System design | Months 11–12 | Design docs for your own systems |
| DevOps in depth | Months 12–13 | Infrastructure as code for the platform |
| Product and GTM | First users at Phase 6; dedicated at months 13–14 | A launch and your first paying customers |
| Forward Deployed Engineer (capstone) | Months 14–16 | Agents deployed for 2–3 real businesses in any industry |
| Build in public | Day 1, ongoing | A public record of the whole journey |
| Career | From month 9 | Job- or client-ready profile |
| Specialization | Month 16+ | A specialist edge |
| Stack electives | After Phase 5, any time | Your app on another stack |

**Track 2** is the evening track. Its 43 sessions link to lessons in [AI Engineering from Scratch](https://github.com/rohitg00/ai-engineering-from-scratch) and to Andrej Karpathy's [Neural Networks: Zero to Hero](https://karpathy.ai/zero-to-hero.html) videos. The content stays in those courses; `vta-learn` teaches it in order and logs it with everything else. Go and star them.

## Stack

The reference stack is **MERN in TypeScript**: MongoDB, Express, React (with Next.js from Phase 2) and Node. Every lesson is written for it. If you use something else (Next.js full stack, Rust, Android, iOS, Flutter, React Native), tell `vta-start` and the tutor adapts each build.

The [`reference/`](reference/) folder has menus of tools for each kind of product: [SaaS](reference/saas-stack.md), [Android](reference/mobile-android.md), [iOS](reference/mobile-ios.md) and [Rust](reference/rust.md). [`templates/prd.md`](templates/prd.md) is the spec template used from Phase 0.

## How an explainer talks to your tutor

An explainer is a web page; your tutor lives in a chat. They cannot see each other, so every explainer ends with a "Share with your tutor" panel. You write what you expected and noticed, and the page adds what you pressed and what the screen showed. It reaches the tutor three ways:

- **Local bridge:** the tutor starts `skills/vta-learn/bridge.mjs`, which serves the explainer on your own computer (127.0.0.1, a random port and token, nothing else served, outside connections blocked by the page policy). While the tutor is waiting (the panel says "Your tutor is waiting"), Send reaches it with no typing or pasting; if it says the tutor is not waiting, Send saves the summary and you tell the tutor in the chat. It needs Node.
- **Copy summary:** works anywhere. Copy it and paste it into the chat. Use "Preview what will be shared" to see exactly what you are sending.
- **Claude chat:** inside claude.ai, Send puts the summary straight into the conversation.

Nothing is sent until you press Send or Copy.

## What's in the repo

```
curriculum.json      every phase, track and lesson: the map the skills read
phases/              written lessons: lesson.md, explainer.html (interactive, animated) and quiz.json
skills/              vta-start, vta-learn, vta-check, vta-review
templates/           the PRD template
reference/           stack menus
scripts/, tests/     checks that keep lessons, quizzes and skills valid
```

## Contributing

Fixes and clearer explanations are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for the lesson and quiz format. Run `npm install`, then `npm test` and `npm run check` before opening a pull request.

## Licences

Anyone can use, share and modify this for free, as long as they don't make money from it.

- Code (scripts, tests, skills) is under the [PolyForm Noncommercial License 1.0.0](LICENSE).
- Lesson content (`phases/`, `tracks/`, `templates/`, `reference/` and `curriculum.json`) is under [CC BY-NC 4.0](LICENSE-CONTENT), with credit to the author.

These are source-available licences, not OSI open source, because they forbid commercial use. For commercial use, ask the author.
