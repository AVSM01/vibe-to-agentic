# Outlines for Phases 3 to 11

Written 2026-12-10, when Phases 0 to 2 were finished. These outlines keep the intent of each phase safe. They are **not** lessons. Each phase is written in full about one phase before the learner reaches it, so the lessons reflect what the learner actually struggled with and what the tools look like by then.

## How to use this file

- Before writing a phase, read its section, then do every item under **Check before writing**. These are the facts that go stale fastest. Search current docs; do not write from memory.
- The lesson count and order are proposals. Change them if the learner's progress log or review queue shows a gap.
- Every lesson follows the same format as Phases 0 to 2 (see `CONTRIBUTING.md`): header, the seven sections in order, an "Adapt it to your business" step, a "Verify it" step that reviews agent output, a "Ship it" post, and a six-question quiz (positions spread, and the correct answer not systematically the longest).
- Register each lesson in `curriculum.json` (and the generator) and let `npm run check` fail until the files exist.

## The thread that runs through the phases

| Phase | What the learner has afterwards |
| --- | --- |
| 1 | Site v1 (static) |
| 2 | Site v2 (Next.js, Tailwind, shadcn/ui, live on Vercel) |
| 3 | Site v3 (animated, interactive diagrams, 3D hero) |
| 5 | Platform API (users, progress, content) |
| 6 | Platform live as a SaaS with real learners, plus their own business app |
| 8 | "Ask the course" tutor on the platform |
| 9 | A platform agent that takes actions |
| 10 | Zero-downtime deploys with monitoring |
| 11 | Their own agent harness: the `vta-learn` tutor rebuilt as one |

Reference stack: MERN + TypeScript (MongoDB, Express, React with Next.js, Node). The tutor adapts each build step to the learner's chosen stack.

## p03: Motion, interaction and 3D

**Starts:** Months 3 to 4. **Ships:** Site v3: animated lessons, interactive diagrams, a 3D hero

**Why this phase:** Motion and interaction are what make a product feel crafted (Phase 1, lesson 9), and they are easy to overdo or to make inaccessible. The learner builds restraint and performance sense along with the techniques.

**Topics (from curriculum.json):** Framer Motion; GSAP and ScrollTrigger; page and view transitions; flows and diagrams: Mermaid, D3, React Flow; Three.js and React Three Fiber; motion performance; reduced motion

**Proposed lessons**
1. Motion with purpose, and reduced motion first (what to animate, durations, easing, `prefers-reduced-motion`)
2. Framer Motion basics: animate, variants, layout animations
3. Gestures and AnimatePresence: enter and exit
4. GSAP core: tweens and timelines
5. ScrollTrigger: scroll-linked and pinned sections
6. Page and view transitions
7. Diagrams: rendering Mermaid in the site, and designing lesson explainers (flow, state change, a motion budget, reduced motion)
8. D3 for data: scales, axes and a progress chart
9. React Flow: an interactive course map
10. Three.js and React Three Fiber: a 3D hero
11. Motion performance: compositor-only properties, frame budget, 3D cost
12. Ship site v3

**Check before writing**
- Current package name and import path for Framer Motion (it has been renamed to Motion).
- GSAP's current licence and which plugins are free.
- Whether the View Transitions API and Next.js support for it is stable, and browser support.
- React Three Fiber and Drei compatibility with the React and Next.js versions of Phase 2.
- Mermaid's current API for client-side rendering.

## p04: Agentic development workflow

**Starts:** Month 4. **Ships:** Your own agent setup and skills

**Why this phase:** This is where "agentic engineer" becomes concrete. The learner stops using an agent by feel and starts running one deliberately, with context they control, tools they chose and reviews they can trust.

**Topics (from curriculum.json):** the Core Four: context, model, prompt, tools; context engineering; skills; using MCP servers; subagents; git worktrees; in-loop vs out-loop work; reviewing agent code and spotting bloat; debugging as a method

**Proposed lessons**
1. The Core Four: context, model, prompt, tools
2. Context engineering: what goes in, what stays out, and why long sessions degrade
3. Standing rules that work: CLAUDE.md and AGENTS.md
4. Skills: write your first one
5. Using MCP servers, and when not to
6. Subagents: delegating a bounded task
7. Git worktrees: parallel work without collisions
8. In-loop and out-loop work
9. Reviewing agent code and spotting bloat
10. Debugging as a method (reproduce, isolate, hypothesise, test)
11. Ship your agent setup and skills (published in your repo)

**Check before writing**
- Current feature set and file formats of the learner's main coding agent (skills, subagents, hooks, memory files).
- The current MCP specification version and the official client setup steps.
- Whether AGENTS.md is still the cross-tool convention.

## p05: Backend with MERN

**Starts:** Months 4 to 6. **Ships:** Platform API: users, progress, content

**Why this phase:** The learner moves from consuming data to owning it. This is the longest phase, and the first where mistakes cost real data, so correctness and security habits start here.

**Topics (from curriculum.json):** Node.js and the runtime; Express with TypeScript; REST design and status codes; OpenAPI docs; data modeling: MongoDB documents; SQL and Postgres; indexes and query plans; Redis basics; auth from first principles: sessions and JWTs; first system design ideas

**Proposed lessons**
1. Node.js and the runtime: event loop, modules, environment
2. Express with TypeScript: a first server
3. REST design and status codes
4. Validation and error handling (never trust input)
5. OpenAPI docs, generated from the code
6. Data modeling: MongoDB documents (embed or reference)
7. Working with MongoDB from Node
8. SQL basics and Postgres
9. Modeling the same data in Postgres: when each fits
10. Indexes and query plans (read an explain output)
11. Redis basics: cache and counters
12. Passwords and sessions, from first principles
13. JWTs and their pitfalls
14. First system design ideas: what breaks at 100, 10,000, 1,000,000 users
15. Ship the platform API

**Check before writing**
- Current Node LTS, Express major version and its defaults, and the current MongoDB driver or ODM version.
- Current Postgres version and the recommended driver.
- Current guidance on password hashing parameters (check the OWASP password storage cheat sheet).
- Current validation library version and API.

## p06: Spec-first full stack and launch

**Starts:** Months 6 to 7. **Ships:** Platform live as a SaaS with real learners; your own business app live

**Why this phase:** The learner ships to real people and takes real money. Money, messages and personal data each have rules, and getting them wrong has legal and trust costs, so the lessons must cite official sources.

**Topics (from curriculum.json):** PRD first; should this app exist?; vertical slices; UPI and Razorpay; WhatsApp and SMS; email; file uploads; real-time with WebSockets; background jobs, queues, cron; webhooks; n8n; Telugu and Hindi (i18n); DPDP Act and privacy; analytics; domains and DNS; communication: docs and demos

**Proposed lessons**
1. PRD first, and the "should this app exist?" test
2. Vertical slices: one feature, front to back
3. Payments: UPI and Razorpay in test mode
4. Webhooks: verifying signatures and idempotency
5. WhatsApp and SMS: what the rules require
6. Email: transactional mail and deliverability
7. File uploads: presigned uploads and limits
8. Real-time with WebSockets
9. Background jobs, queues and cron
10. n8n: automation without code, and its limits
11. i18n: Telugu and Hindi
12. The DPDP Act and privacy by design
13. Analytics that respect users
14. Domains and DNS
15. Communication: docs and demos
16. Launch: the platform live with real learners
17. Launch your own business app (the learner's own project)

**Check before writing**
- Razorpay's current API, test mode, and webhook verification docs.
- WhatsApp Business Platform's current policy, templates and pricing; India SMS registration (DLT) requirements.
- The current status and enforcement timeline of the DPDP Act and its rules, from official government sources. Add "not legal advice" and point to a professional for a real business.
- Current queue library and the hosting choice for long-running workers.

## p07: Quality bar

**Starts:** Months 7 to 8. **Ships:** A security audit of your own app

**Why this phase:** Agents write code that works on the happy path. This phase gives the learner the habit and tools to prove it also holds up against mistakes and attackers.

**Topics (from curriculum.json):** unit, integration and end-to-end tests; OWASP Top 10; code review; red-team your app with agents

**Proposed lessons**
1. The test pyramid, and writing a test first
2. Unit tests with Vitest
3. Integration tests against a real test database
4. End-to-end tests with Playwright
5. OWASP Top 10, applied to your own app
6. Code review: what to look for in agent output
7. Red-team your app with agents (in a safe, owned environment)
8. Ship a security audit of your own app

**Check before writing**
- The current edition of the OWASP Top 10 and its category names.
- Current Playwright and Vitest setup.
- Keep all offensive testing limited to apps the learner owns.

## p08: LLM layer and generative UI

**Starts:** Months 8 to 9. **Ships:** 'Ask the course' tutor on the platform; PDF extractor exercise

**Why this phase:** The learner adds model calls to the product and learns where they fail. Trust, cost and evals matter as much as getting a demo to work.

**Topics (from curriculum.json):** tokens and context windows; streaming; tool calling and structured output; embeddings and RAG with Atlas Vector Search; generative UI: AI-streamed React components; evals; LLM cost: tokens, semantic caching, model choice; local models with Ollama; jagged intelligence: trust, verify, override

**Proposed lessons**
1. Tokens and context windows
2. Streaming responses to the browser
3. Tool calling and structured output
4. Embeddings
5. RAG with Atlas Vector Search
6. Generative UI: AI-streamed React components, including an "explain this concept" answer that streams a diagram or interactive explainer
7. Evals: how you know it works
8. LLM cost: tokens, semantic caching, model choice
9. Local models with Ollama
10. Jagged intelligence: trust, verify, override
11. Ship "Ask the course" (and the PDF extractor exercise)

**Check before writing**
- Current model names, context sizes and prices, from the providers' own pages. Never write these from memory.
- How the current AI SDK maps tool calls to React components (streaming UI), and how to sandbox model-written HTML or components so an answer cannot run untrusted code in the page.
- The current API and package versions of the AI SDK or provider SDK used.
- Atlas Vector Search's current index and query syntax.
- Ollama's current install steps and model list.

## p09: Agentic core and agent-native infrastructure

**Starts:** Months 9 to 10. **Ships:** A platform agent that takes actions

**Why this phase:** An agent that acts is a new kind of risk. The learner builds one, then learns to trace it, constrain it and defend it.

**Topics (from curriculum.json):** the reason-act-observe loop; agent memory; building MCP servers; LangGraph; Langfuse tracing; agent security: prompt injection, tool permissions, data leaks; agent-native docs: llms.txt; onboarding as 'the text you paste to your agent'

**Proposed lessons**
1. The reason-act-observe loop, from scratch
2. Agent memory: short-term, long-term, and what to forget
3. Building an MCP server for the platform
4. LangGraph: structured agent workflows
5. Langfuse: tracing what the agent did
6. Agent security: prompt injection, tool permissions, data leaks (including approval cards that show exactly what the agent will do before it does it)
7. Agent-native docs: llms.txt and docs agents can read
8. Onboarding as "the text you paste to your agent"
9. Ship a platform agent that takes actions

**Check before writing**
- The current MCP spec and SDK APIs.
- LangGraph's current JavaScript API and Langfuse's current SDK.
- Whether llms.txt is still a live convention, and who reads it.
- Current prompt injection guidance from the model providers and OWASP.

## p10: Production and DevOps core

**Starts:** Months 10 to 11. **Ships:** Zero-downtime deploys with monitoring

**Why this phase:** Everything so far runs on managed hosting. The learner now learns what sits underneath, enough to run the platform reliably and to recover from failure.

**Topics (from curriculum.json):** Docker; CI/CD with GitHub Actions; monitoring and alerts; rate limiting; secrets management; zero-downtime deploys

**Proposed lessons**
1. Docker: images, containers and Compose
2. CI/CD with GitHub Actions
3. Monitoring and alerts
4. Rate limiting
5. Secrets management
6. Zero-downtime deploys, and rollbacks
7. Ship zero-downtime deploys with monitoring

**Check before writing**
- The current hosting option the course uses and its free tier or costs.
- Current GitHub Actions features and security guidance (pinning actions, token permissions).
- The current monitoring tool's free tier and setup.

## p11: Harness engineering

**Starts:** Months 11 to 12. **Ships:** Your own agent harness: the vta-learn tutor rebuilt as one

**Why this phase:** The capstone of the core path. The learner stops using someone else's agent loop and builds their own: tools, context, permissions, hooks, evals and traces, with the `vta-learn` tutor as the project.

**Topics (from curriculum.json):** tools, context, permissions, hooks; evals and traces; harness security; orchestrator agents; out-loop agents that work while you sleep; private benchmarks

**Proposed lessons**
1. Anatomy of a harness: tools, context, permissions, hooks
2. Evals and traces for a harness
3. Harness security
4. Orchestrator agents
5. Out-loop agents that work while you sleep
6. Private benchmarks: measuring your own agents
7. Ship your harness: `vta-learn` rebuilt as one

**Check before writing**
- The current agent SDK APIs the harness is built on.
- Current best practice for permissions, sandboxing and unattended agents.
- What the learner's own earlier phases produced; this phase should reuse their platform, not a toy.

## Open decisions to revisit when each phase is reached

- Which hosting provider the course standardises on for Phase 10 (and what free tiers exist then).
- Which payment provider other than Razorpay to cover for learners outside India.
- Whether the Track 2 (how AI works) material merges with Phase 8 at month 8 as planned, or runs fully separately.
