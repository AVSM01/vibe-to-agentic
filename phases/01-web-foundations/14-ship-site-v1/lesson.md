# Ship site v1

> Shipping is a skill. Done and live beats perfect and local.

**Type:** Build
**Prerequisites:** p01-l13
**Time:** ~90 minutes

## The problem

Everything you've built in Phase 1 only runs on your machine. Nobody can see it, link to it, or give you feedback. Many people stall at exactly this point, polishing forever. Deploying is also its own skill: build steps, environment differences, a URL that breaks because a path was relative in one place and absolute in another. This lesson gets site v1 live, checked and announced.

## The concept


**Explore it:** [interactive explainer](explainer.html). Open the file in your browser, or ask your tutor: "show me the explainer". It is a simplified model, so use it to see the idea, then build the real thing below.
**Static hosting.** Site v1 is static: HTML, CSS and compiled JavaScript, with data fetched from GitHub. A static host stores those files on a **CDN** (servers around the world) and serves them over HTTPS. Vercel, Netlify, Cloudflare Pages and GitHub Pages all do this for free.

**Continuous deployment.** Connect the host to your GitHub repository and every push to `main` triggers a build and a new deploy. Every pull request gets its own **preview URL** — so you can check changes before they reach the real site.

```mermaid
graph LR
  A["git push"] --> B["GitHub"] --> C["Vercel: npm run build"] --> D["CDN"] --> E["Your URL"]
  B -->|"pull request"| F["Preview URL"]
```

**A launch checklist** — what "shipped" means in this course:

- It loads on a phone and on a laptop.
- Every link works; no console errors.
- Lighthouse scores are recorded (Performance, Accessibility, Best Practices, SEO).
- It has a title, description and a social preview image (`og:image`) so links look good when shared.
- The README says what it is and links to the live URL.

## Build it

1. **Prepare the build.** Make sure `npm run build` in `site/` produces `site/js/` from a clean clone (delete `js/`, run it, check the site).
2. **Meta tags.** In every page's `<head>`, add a `<meta name="description">` and Open Graph tags (`og:title`, `og:description`, `og:image`). Make a simple 1200×630 preview image.
3. **Deploy to Vercel.** Sign in to vercel.com with GitHub, *Add New → Project*, import your repository, and set:
   - Root Directory: `site`
   - Framework Preset: *Other*
   - Build Command: `npm run build`
   - Output Directory: `.`
4. **Check it live.** Open the URL on your phone. Click every link. Open DevTools → *Console* and look for errors. Run Lighthouse and write the four scores in your README.
5. **Preview deploys.** Make a small change on a branch, open a pull request, and open the preview URL Vercel posts on it. Merge when it looks right.
6. **Optional:** add a custom domain in Vercel's project settings.
7. Commit: `site v1: launch`.

**Adapt it to your business:** deploy your business page the same way, and send the link to one real customer or colleague with one question: "What's confusing here?"

## Understand it

1. What does a CDN do for someone opening your site from another country?
2. Why is a preview URL per pull request useful once more than one person (or agent) changes the site?
3. Your site works locally but the live version shows a blank lesson page. Name three things you'd check, in order.

## Verify it

Ask an agent to *"review my site for launch readiness"* and give it the live URL and the checklist above. Then check its claims yourself:

- Did it actually open the site, or did it guess from the code? (Ask it what it saw.)
- Pick two of its findings and confirm them in the browser.
- Did it miss anything on your checklist?

An agent's review is a draft. Your check is the review.

## Ship it

This is the Phase 1 launch. Post it on your five platforms (X, LinkedIn, YouTube or Shorts, Instagram, and a blog or dev.to post), each in the native format of the platform:

- what you built and the live link
- one thing you learned that surprised you
- your Lighthouse scores
- what you're building next (Phase 2: the same site, rebuilt in React)

Then run the unit check (`vta-check`) for Phase 1.

## Exercises

1. **Easy:** Add a `404.html` page that links back home, and check Vercel serves it for a missing URL.
2. **Medium:** Get your Lighthouse Performance score above 95 on mobile, and write down what changed it.
3. **Hard:** Deploy the same site to a second host (Netlify or Cloudflare Pages) and compare build time, first-load speed and setup effort.
