# Vibe to Agentic: design

Date: 2026-12-08 · Status: approved 2026-12-08 (v3.1: everything from the author's notes)

## Intent

The author is a vibe coder in Hyderabad with no CS background. He is learning to become an Agentic Fullstack Engineer, and in the end a Forward Deployed Engineer: someone who builds and deploys AI agents inside real businesses.

He wants two things from this project:

1. **For himself:** a learning path as clear and well-structured as AI Engineering from Scratch (AIE). Every lesson has the same shape, a quiz and a progress log, with an AI tutor teaching it.
2. **For everyone else:** the same course, published as he learns it. It comes as a skill pack anyone can install on their own agent, plus a website.

His notes set the guiding principles:
- Outsource syntax, never understanding.
- Write a spec before any code.
- Agents are interns whose work you check.
- Taste stays human.
- Build in public from day one.

## Goals

- **One public repo, `vibe-to-agentic`, as the single source.** Lessons are text files, skills read them, and the website shows them. This is the same model AIE uses.
- **A shared core for every stack, plus add-on tracks for depth** (option 1, chosen by the author).
- **MERN in TypeScript is the reference stack:** MongoDB, Express, React (with Next.js) and Node. Every "build it" step is written for this stack. The tutor adapts that step to whichever stack the learner chose.
- **A lesson map for the whole course.** Phases 0 and 1 are written out in full, with quizzes. Everything else is written when the author reaches it.
- **Three skills that anyone can install** with `npx skills add AVSM01/vibe-to-agentic`:
  - `vta-start`: onboarding. It covers mission, stack, entry point and tracks, and writes `VTA-LEARNING.md`.
  - `vta-learn`: one lesson per session, ending with a quiz and a progress log entry.
  - `vta-check`: a quiz on a whole phase or track.
- **The author's own project is the Vibe to Agentic platform itself, all the way through.** It's plain HTML/CSS/TS in Phase 1, Next.js in Phase 2, and gets motion and 3D in Phase 3. Then it grows into a real SaaS: accounts, progress sync, payments (paid certificates or a pro tier), WhatsApp lesson reminders, an "ask the course" tutor, and agents.
- **Any business, any industry.** Each learner picks their own business and industry in `vta-start` (a clinic, a salon, a gym, retail, logistics...). The tutor fits every "build it" step to it. Nothing in the course assumes one industry.
- **Four skills:** the three above, plus `vta-review`, a weekly review that reads the progress log, grades the week honestly, and plans the next one.
- **Public-course hygiene:**
  - PolyForm Noncommercial 1.0.0 for code and CC BY-NC 4.0 for lesson text (changed after v3.1: free to use and modify, not for commercial use)
  - `CONTRIBUTING.md`
  - a feedback channel (GitHub issues)
  - CI checks on every push: quiz schema, required lesson sections, working links

## Non-goals

- **No new AI/ML content.** Track 2 (understanding how AI works) uses AIE plus Karpathy's Zero to Hero, and Vibe to Agentic links to them.
- **No writing later phases or tracks ahead of time.**
- **No game development, Web3 or embedded systems.** Each is a career of its own.
- **No accounts or payments on the platform** until the course itself teaches them (Phases 5–6).

## Anti-goals

- **Lessons that teach syntax to memorize** instead of the reason things work.
- **Presenting the course as expert teaching.** It's framed as "a course I'm taking in public, with an AI tutor."
- **Copying other people's skills or lesson text into the repo.** Other skills are linked by name and source.
- **A beautiful site with nobody learning on it.** The author's own progress is the measure.

## Constraints

- The author works on Windows, in VS Code with Claude Code, and has an RTX 5060 GPU. He has about 2–3 hours a day.
- **Progress file:** `VTA-LEARNING.md` lives in the learner's project folder. A claude.ai chat can't keep files between chats, so the skills point learners to an agent that has a working folder.
- **Skill names:** they can't contain "claude" or "anthropic", can't clash with built-in skills, and descriptions can't contain angle brackets. That's why every name starts with `vta-`.

## Approaches considered

1. **Shared core plus stack tracks: chosen.**
   - Core lessons teach ideas that apply to any stack, with one reference "build it" step.
   - The tutor adapts that step to the learner's stack.
   - Each track gives one stack or skill area its depth, and is written when someone takes it.
2. **Every lesson written for every stack.** Rejected: five to six times the work, and it would stall the course.
3. **Lessons with no stack at all, where the tutor makes up every build step.** Rejected: quality varies and nothing can be checked in advance.

## The decided how

### Repo layout

```
vibe-to-agentic/
  README.md                    intro, phase and track tables, install line
  curriculum.json              phases and tracks → lessons (id, title, outcome, ships, prereqs, minutes, resources, status)
  phases/NN-slug/LL-slug/      lesson.md + quiz.json (6 questions: 1 pre, 3 check, 2 post, AIE's schema)
  tracks/<track>/LL-slug/      same lesson format
  skills/vta-start | vta-learn | vta-check | vta-review/SKILL.md
  .github/workflows/check.yml  lesson checks
  LICENSE, LICENSE-CONTENT, CONTRIBUTING.md
  templates/prd.md             the spec template every project starts from
  reference/saas-stack.md, mobile-android.md, mobile-ios.md, rust.md   pick-one-per-category menus, not curriculum
  site/
```

### Lesson shape

- The problem
- The concept (the why, with no code)
- Build it on your project (spec, agent builds, you direct)
- Understand it (explain-why checkpoints)
- Verify it (find the agent's mistake)
- Ship it (commit, deploy, post)
- Exercises

### Core phases

| # | Phase | Ships |
|---|---|---|
| 0 | **Mindset and setup:** terminal, Git, VS Code, Claude Code, first spec | repo and Day 1 post |
| 1 | **How computers and the web work, plus taste:** networks (DNS, TCP, HTTP), HTML, CSS, JavaScript leading into TypeScript basics, accessibility, Git | site v1 |
| 2 | **Frontend engineering:** TypeScript, React, Next.js, Tailwind and shadcn, TanStack Query, performance and SEO | site v2 on Vercel |
| 3 | **Motion, interaction and 3D:** Framer Motion, GSAP and ScrollTrigger, transitions, flows (Mermaid, D3, React Flow), Three.js and React Three Fiber, reduced motion | site v3 |
| 4 | **Agentic development workflow:** the Core Four (context, model, prompt, tools), context engineering, skills, MCP, subagents, worktrees, in-loop vs out-loop work, reviewing agent code, spotting bloat, debugging as a method | his own working setup and skills |
| 5 | **Backend with MERN:** Node, Express and TS, REST, OpenAPI docs, data modeling (MongoDB and SQL/Postgres), indexes and query plans, Redis basics, auth from first principles. System design ideas start here. | platform API: users, progress, content |
| 6 | **Spec-first full stack and launch:** PRD first, the "should this app exist?" question, vertical slices; UPI and Razorpay, WhatsApp and SMS, email, uploads, real-time (WebSockets), background jobs, queues, cron, webhooks, n8n, Telugu and Hindi, the DPDP Act, analytics, domains. Communication starts as a thread here. | platform live as a SaaS with real learners; each learner's own business app live |
| 7 | **Quality bar:** testing, OWASP, code review, red-team your own app with agents ("make it secure, then agents try to break it") | audit of his own app |
| 8 | **LLM layer and generative UI:** streaming, tool calling, RAG with Atlas Vector Search, AI-streamed React components, evals, LLM cost (tokens, semantic caching, model choice), local models with Ollama, the trust / verify / override test for jagged intelligence | "ask the course" tutor on the platform (the AI Tutor MVP); PDF extractor as an exercise |
| 9 | **Agentic core and agent-native infrastructure:** the reason-act-observe loop, memory, MCP servers, LangGraph, Langfuse, agent security (prompt injection, tool permissions, data leaks), agent-native docs and onboarding (llms.txt, "the text you paste to your agent") | a platform agent, e.g. a study planner that acts |
| 10 | **Production and DevOps core:** Docker, CI/CD, monitoring, rate limits | zero-downtime deploys |
| 11 | **Harness engineering:** building the tools, context, permissions, hooks, evals and traces around a model so agents run reliably, plus harness security, orchestrator agents, out-loop agents that work while you sleep, private benchmarks | his own agent harness (the `vta-learn` tutor rebuilt as one) |

### Tracks

| Track | Starts | What it covers |
|---|---|---|
| Python | month 1, evenings | Enough for Track 2 and AI tools |
| Track 2: how AI works (AIE plus Zero to Hero) | month 1, evenings, all the way through | A route of about 30 sessions marked "linked", each pointing to an AIE lesson or a Zero to Hero video. Month 1: Python and math. Months 2–5: micrograd, makemore, AIE Phase 3. Month 6: GPT and AIE Phase 7. Month 7: the tokenizer and a mini GPT on the RTX 5060. Month 8: Intro to LLMs, fine-tuning and evaluation, then the merge with Phase 8. |
| System design | dedicated at month 11–12, after running a real app | Scaling, caching, queues, events, case studies |
| DevOps (deep) | month 12–13, after Phase 10 | Cloud (AWS), Kubernetes, Terraform, observability |
| Product and GTM | first users at Phase 6; dedicated at month 13–14 | PRDs, research, positioning, pricing, sales, content, launch; Indian business basics (GST, invoicing, contracts, registration) |
| Forward Deployed Engineer (capstone) | month 14–16 | Discovery with customers, integrating with their messy systems, deploying agents where the customer runs things, evals in production, customer communication. Done for 2–3 real businesses in any industry. |
| Build in public | Day 1, ongoing | X daily, LinkedIn and YouTube weekly, Reddit and Instagram per milestone; one post per lesson's "ship it" step |
| Specialization | month 16+ | AI SaaS products, fine-tuning, agentic infrastructure, or multimodal (via AIE Phases 10–12) |
| Career | from month 9 | Portfolio, resume, coding interview practice, open source, freelancing |
| Stack electives | after Phase 5, any time | Rust (Axum, SQLx, Leptos), Next.js with FastAPI, Android (Kotlin, Compose), iOS (Swift, SwiftUI), Flutter, React Native and Expo, desktop (Electron, Tauri) |

The author's planned path is the core phases, Track 2, Python, system design, DevOps, product and GTM, then the FDE capstone. That's about 16 months at 2–3 hours a day.

### Phase 0 and 1 lessons (written out in full)

**Phase 0:**
1. Vibe coding vs agentic engineering
2. Terminal and files
3. Git and GitHub
4. Your agent setup and your first spec

**Phase 1:**
1. How a computer runs code
2. How the internet works (DNS, TCP, HTTP)
3. HTML as meaning
4. The CSS box model and cascade
5. Flexbox
6. Grid
7. Responsive, mobile-first design
8. Accessibility basics
9. Taste: why Linear, Vercel and Stripe feel premium
10. JavaScript values, functions and the DOM
11. Events and the event loop
12. From JavaScript to TypeScript
13. Fetch and async: loading lessons into the page
14. Ship site v1 to Vercel and post it

### Skills behaviour

These mirror AIE's `start-learning`, `learn` and `check-understanding`.

- **Content sources:** the skills read lessons from the cloned repo, or fetch them from `raw.githubusercontent.com` when it isn't cloned.
- **`vta-start` asks:**
  - why you're learning
  - hours per week
  - your stack
  - what you want to build

  It then places you in a phase (by quiz, or you choose) and lets you pick tracks. It writes `VTA-LEARNING.md` with: Mission, Stack, Placement, Path (core and tracks), Progress log and Review queue.
- **`vta-start` also asks** which business and industry you're building for, and records it under Mission.
- **`vta-review`** runs weekly. It reads the progress log and review queue, grades the week against the planned pace, names the one thing to fix, and writes next week's plan into `VTA-LEARNING.md`.
- **`vta-learn`** works through one lesson per session:
  - runs the pre-question, teaches section by section, asks the check questions, then the post questions
  - adapts the "build it" step to your stack and your business
  - logs the result and adds weak lessons to the review queue
  - teaches Track 2 sessions by fetching the linked AIE lesson and its quiz, or giving the video with checkpoints, and logs them in the same file
  - when you keep asking for more resources instead of shipping, says plainly: stop researching, build

## Left to the builder

- The schema of `curriculum.json`
- The wording of quiz questions
- Resource links
- How site v1 renders markdown
- Minute estimates

Calls made on the author's behalf, which he can change:
- the `vta-` prefix
- the order of Phases 3 and 4
- "generative UI" placed in Phase 8
- harness engineering as a core phase rather than a track
- FDE practised with real businesses in any industry
- the author's own project being the platform itself
- maps moved out of the core (they're industry-specific)
- the author's earlier projects: AI Tutor MVP → the platform tutor; PDF extractor → a Phase 8 exercise; facility management → a candidate for his own business app
- the GitHub owner `AVSM01`
