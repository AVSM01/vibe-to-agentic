# SaaS stack menu

A menu, not a shopping list. For each category the **reference pick** is what this course uses (MERN in TypeScript, with Next.js from Phase 2); the alternatives are good choices you'll meet in jobs and client work. Learn the reference pick when the phase reaches it; reach for an alternative only when you have a reason.

Tools change fast. Check each one's current docs and pricing before you commit to it.

## Foundations

| Category | Reference pick | Alternatives | Phase |
|---|---|---|---|
| Languages | TypeScript (strict) | JavaScript, Python (Track 2 and AI tooling) | 1 |
| Markup and styling | Semantic HTML, modern CSS | — | 1 |
| Version control | Git, GitHub, pull requests | GitLab | 0 |

## Frontend

| Category | Reference pick | Alternatives | Phase |
|---|---|---|---|
| UI library | React | Vue, Svelte | 2 |
| Framework | Next.js (App Router) | Vite + React Router, Remix, Astro | 2 |
| Styling | Tailwind CSS | CSS Modules | 2 |
| Components | shadcn/ui | Radix, Headless UI | 2 |
| Server state | TanStack Query | SWR | 2 |
| Client state | Zustand | Redux Toolkit, Jotai | 2 |
| Motion and 3D | Motion (Framer Motion), GSAP, Three.js / React Three Fiber | Lottie, CSS animations | 3 |

## Backend and data

| Category | Reference pick | Alternatives | Phase |
|---|---|---|---|
| Runtime | Node.js | Bun, Deno | 5 |
| Server | Express | Fastify, Hono, NestJS; FastAPI or Django (Python) | 5 |
| API style | REST with validation (Zod) | tRPC, GraphQL | 5 |
| Real-time | Server-Sent Events, WebSockets | Socket.IO | 5, 8 |
| Database | MongoDB (Atlas) with Mongoose | PostgreSQL (Supabase, Neon), MySQL | 5 |
| Cache and sessions | Redis | Valkey, Upstash | 10 |
| Background jobs | BullMQ | Agenda, cron jobs; Celery (Python); RabbitMQ, Kafka at scale | 10 |
| Search | MongoDB Atlas Search | Meilisearch, Typesense, Algolia, Elasticsearch / OpenSearch | 6 |

## Product services

| Category | Reference pick | Alternatives | Phase |
|---|---|---|---|
| Auth | Auth.js (NextAuth) or Clerk | Supabase Auth, Firebase Auth, Auth0 | 6 |
| Payments | Stripe | Paddle, Lemon Squeezy, Polar, Dodo Payments; Razorpay (India) | 6 |
| Email | Resend | Postmark, SendGrid, Mailgun, Amazon SES | 6 |
| File storage | Cloudflare R2 | AWS S3, Supabase Storage, Google Cloud Storage, Uploadcare | 6 |
| Analytics | PostHog | Plausible, Google Analytics, Mixpanel | 6 |
| Customer support | Crisp | Intercom, Zendesk, Help Scout, Tawk | product-gtm |
| Automations | Webhooks, n8n | Zapier, Make | 9 |

## AI layer

| Category | Reference pick | Alternatives | Phase |
|---|---|---|---|
| Model APIs | Anthropic API, OpenAI API | Gemini API, open models via Hugging Face or Replicate | 8 |
| Streaming and generative UI | Vercel AI SDK | Direct SSE streaming | 8 |
| Vector search | MongoDB Atlas Vector Search | pgvector, Qdrant, Pinecone | 8 |
| Orchestration | Plain TypeScript first, then an agent SDK | LangChain, LlamaIndex | 9 |
| Agent tools | Model Context Protocol (MCP) | Provider tool calling | 9 |
| LLM observability | Langfuse | LangSmith | 9 |

## Quality, security and operations

| Category | Reference pick | Alternatives | Phase |
|---|---|---|---|
| Unit and integration tests | Vitest, Supertest | Jest; Pytest (Python) | 7 |
| End-to-end tests | Playwright | Cypress | 7 |
| API testing | Bruno | Postman, Hoppscotch | 5 |
| Lint and format | ESLint, Prettier | Biome; Ruff (Python) | 4 |
| Security | OWASP Top 10, rate limiting, secrets in a manager | Cloudflare WAF, Doppler, Vault | 7 |
| Hosting | Vercel (frontend), Railway or Render (API) | Netlify, Fly.io, AWS | 6, 10 |
| Domains and DNS | Cloudflare | Namecheap, Porkbun | 6 |
| Containers and CI/CD | Docker, GitHub Actions | — | 10 |
| Infrastructure as code | Terraform | Pulumi | devops |
| Orchestration at scale | Kubernetes (only when needed) | ECS, Fly Machines | devops |
| Errors and monitoring | Sentry, UptimeRobot | Datadog, New Relic, LogRocket | 10 |
| Logs and tracing | Pino, OpenTelemetry | Winston; Loki + Grafana | 10 |

## Design, docs and working practice

| Category | Reference pick | Alternatives | Phase |
|---|---|---|---|
| Design | Figma, a design system with tokens | Penpot | 1–3 |
| Accessibility | WCAG 2.2 AA | — | 1 |
| API docs | OpenAPI | — | 5 |
| Versioning | Semantic versioning, changelogs | — | 6 |
| Project management | GitHub Projects | Linear, Jira, Notion | 4 |
| Architecture | Modular monolith first | Microservices and event-driven design when the need is proven | system-design |
| Marketing | Search Console, a newsletter (Kit), scheduled posts (Buffer) | — | product-gtm |
