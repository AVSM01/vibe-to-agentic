# Ship site v2

> You have done this once. Now do it with a framework, a build you can trust and numbers to show for it.

**Type:** Build
**Prerequisites:** p02-l11
**Time:** ~90 minutes

## The problem

Site v1 was static files. Site v2 is a Next.js application with a build step, environment settings, dynamic metadata and a project folder that lives inside a larger repository. Deploying is the first time all those decisions meet one machine that is not yours. Typical failures: a build that passes locally but fails on the host, a missing environment variable, the wrong root directory, a page that is dynamic when you expected static, or social previews pointing at `localhost`. The way to avoid surprises is a repeatable launch routine.

## The concept


**Explore it:** [interactive explainer](explainer.html). Open the file in your browser, or ask your tutor: "show me the explainer". It is a simplified model, so use it to see the idea, then build the real thing below.
**What Vercel does for Next.js.** It runs your build (`next build`), serves static pages from its CDN and runs any server-side code on demand. Every push to your production branch deploys to production, and every other branch or pull request gets its own preview URL. A framework preset is detected automatically.

**Your repo has more than one folder.** Your journey repo contains the course files, maybe a `site/` folder from Phase 1 and now `site-v2/`. The host needs to know which folder is the app: set the project's **Root Directory** to `site-v2`.

**Environment variables.** Anything your build or server code needs that is not in git (an API key, the production URL) is configured in the host's settings, never committed. Remember lesson 6: a variable prefixed `NEXT_PUBLIC_` is visible to every visitor.

**Pre-launch checklist for a Next.js site:**

1. `npm run lint` and `npm run build` pass locally from a clean install (`rm -rf node_modules .next && npm ci && npm run lint && npm run build`). Next.js 16 builds no longer run the linter.
2. The build output shows the routes you expect as static or dynamic.
3. Production URL is set in `metadataBase` (lesson 11), not `localhost`.
4. Lighthouse on the *deployed* URL: record Performance, Accessibility, Best Practices, SEO (aim for 95 or higher on mobile).
5. Every internal link works; the 404 page works; the console is clean.
6. Keyboard-only walkthrough passes (search dialog, tabs, theme toggle).
7. Sitemap, robots and the social preview all work on the live URL.
8. README: what it is, the live link, how to run it.

**Rollbacks.** Each deployment is kept. If a release is broken, promote a previous deployment back to production from the host's dashboard, then fix forward. Knowing this exists makes shipping less scary.

```mermaid
flowchart LR
  A["git push main"] --> B["Vercel build: next build"]
  B -->|pass| C["Production deploy"]
  B -->|fail| D["Logs: fix and push"]
  E["Pull request"] --> F["Preview URL"]
  C -->|"broken?"| G["Promote earlier deployment"]
```

## Build it

1. **Clean build.** Run the clean-install lint and build from the checklist. Fix anything that fails.
2. **Deploy to Vercel.** *Add New → Project*, import your repository, and set Root Directory to `site-v2`. Leave the framework preset as Next.js. Deploy.
3. **Update the URL.** After the first deploy, set the real production URL in `metadataBase` and the sitemap, and redeploy.
4. **Read the build log.** Find the route table and confirm that lesson pages are static. If any page is unexpectedly dynamic, find the cause (usually `cookies()`, `headers()` or `searchParams`).
5. **Run the checklist** on the live URL, including Lighthouse (mobile) and the keyboard walkthrough. Put the four scores in the README next to the Phase 1 scores.
6. **Preview deploy.** Make a small change on a branch, open a pull request and use its preview URL to check it before merging.
7. **Practise a rollback.** In the Vercel dashboard, promote the previous deployment, confirm the old version is live, then promote the new one again. After a rollback, Vercel stops auto-assigning production domains to new pushes until you promote a deployment again, so finish by promoting the newest one.
8. Commit: `site v2: launch`.

**Adapt it to your business:** deploy a version of your own business page with real content and send the link to one customer with the question "what is confusing here?"

## Understand it

1. Why does the deployment need a Root Directory setting for this repo?
2. What belongs in environment variables and what must never be in git?
3. Your lesson pages came out dynamic instead of static in the build output. Where do you look?
4. What is the fastest safe response to a broken production release?

## Verify it

Ask an agent to *"review my site for launch readiness"*, giving it the live URL and the checklist above. Then check its claims yourself:

- Did it really open the live site, or review only the code? Ask what it saw.
- Pick three of its findings and confirm them in the browser or in the build log.
- What did it miss from your checklist? Add that to the list for next time.

An agent's review is a draft. Your check is the review.

## Ship it

This is the Phase 2 launch. Post it on your platforms in each one's native format:

- what you rebuilt, the live link and the before/after of v1 and v2;
- your Lighthouse scores and the one change that helped most;
- one mistake you made and how you found it (the hydration error or a dynamic route are good candidates);
- what's next (Phase 3: motion, interaction and 3D).

Then run the unit check (`vta-check`) for Phase 2.

## Exercises

1. **Easy:** Add a custom domain and confirm HTTPS works.
2. **Medium:** Add a simple analytics tool and confirm, through the performance numbers, what it costs you.
3. **Hard:** Add a GitHub Actions workflow that runs `npm run lint`, `npm run build` and type-checking on every pull request, and make it a required check before merge.
