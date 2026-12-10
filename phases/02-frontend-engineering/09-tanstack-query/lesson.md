# TanStack Query: server state

> Data that lives on a server is not your state. Treat it as a cache with an expiry date, and most of the hard parts disappear.

**Type:** Build
**Prerequisites:** p02-l08
**Time:** ~90 minutes

## The problem

In Phase 1 you fetched with `fetch` and wrote the three states (loading, success, error) by hand. In React that grows into `useState` for data, `useState` for loading, `useState` for error, an effect to start the request, and a flag to ignore stale responses. Repeat for every request and you get duplicated requests, flashes of loading on every visit, no retry and screens that never update. Agents write this boilerplate fluently and get the edge cases wrong. A better model is to separate **server state** from **UI state** and give server state a library built for it.

## The concept


**Explore it:** [interactive explainer](explainer.html). Open the file in your browser, or ask your tutor: "show me the explainer". It is a simplified model, so use it to see the idea, then build the real thing below.
**UI state** belongs to the browser: whether a dialog is open, what is typed in a box. **Server state** is a copy of something owned elsewhere: GitHub commits, a user's orders, a lesson list from an API. It can change without you knowing, be shared by many components, and be out of date. It needs caching, refetching and invalidation, not just `useState`.

**TanStack Query** (version 5) manages that. The core is one hook:

```tsx
"use client";
import { useQuery } from "@tanstack/react-query";

type Commit = { sha: string; commit: { message: string } };

async function fetchCommits(): Promise<Commit[]> {
  const res = await fetch("https://api.github.com/repos/OWNER/REPO/commits?per_page=5");
  if (!res.ok) throw new Error(`GitHub responded ${res.status}`);   // essential
  return res.json();
}

export function Activity() {
  const { data, isPending, isError, error, refetch } = useQuery({
    queryKey: ["commits", "OWNER/REPO"],
    queryFn: fetchCommits,
  });

  if (isPending) return <p>Loading…</p>;
  if (isError) return <button onClick={() => refetch()}>Failed: {error.message}. Retry</button>;
  return <ul>{data.map(c => <li key={c.sha}>{c.commit.message}</li>)}</ul>;
}
```

Key ideas:

- **`queryKey`** identifies the data. Same key, same cache entry, shared between components. Put every variable the data depends on in the key: `["commits", owner, repo]`. A change in the key triggers a new fetch.
- **`queryFn`** must return a Promise and **throw on failure**. `fetch` does not throw on 404 or 500 (lesson 13 of Phase 1), so you must check `res.ok` yourself. Otherwise Query treats the error page as a success.
- **`isPending`** means there is no data yet (this is the version 5 name; older tutorials say `isLoading`). **`isFetching`** means a request is in flight, including background refreshes. You can have data and still be fetching.
- **Stale and fresh.** Cached data is **stale** immediately by default (`staleTime: 0`), so Query refetches in the background when a component mounts, the window regains focus or the network reconnects. Set `staleTime` (for example 60 seconds) for data that rarely changes. **Offline is different from failed.** By default (`networkMode: "online"`) a query that cannot reach the network is *paused*, not errored: `isPending` stays true and `fetchStatus` is `"paused"`. Show a "You're offline" message for that state. Unused cache is garbage-collected after `gcTime` (five minutes by default).
- **Retries.** A failed query retries a few times with backoff before reporting an error.
- **Mutations** change data on the server with `useMutation`. Afterwards you **invalidate** the related query keys so affected screens refetch.

**Setup in Next.js.** The hooks only work in Client Components, under a provider that holds the cache. Create a `"use client"` file that makes one `QueryClient` per browser session and wraps `children`:

```tsx
"use client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

export function Providers({ children }: { children: React.ReactNode }) {
  const [client] = useState(() => new QueryClient({
    defaultOptions: { queries: { staleTime: 60_000 } },
  }));
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}
```

Use that in the root layout around `{children}`. (Creating the client with `useState` keeps one instance across renders. Never create it at module level on the server, where it would be shared between visitors.)

**When not to use it.** Data you can fetch once in a Server Component, because it is not interactive or personal, needs no Query (lesson 6). Reach for it when the browser must fetch, refresh or change data after the page has loaded. Advanced setups can prefetch on the server and hand the cache to the browser; that is a later optimisation.

```mermaid
stateDiagram-v2
  [*] --> Pending: first mount, no data
  Pending --> Success: queryFn resolves
  Pending --> Error: queryFn throws (after retries)
  Success --> Refetching: stale + focus/mount
  Refetching --> Success
  Error --> Pending: retry clicked
```

## Build it

Add a live activity widget to site v2.

1. Install `@tanstack/react-query`. Create `src/components/Providers.tsx` as above and wrap the app's `children` with it in `layout.tsx`.
2. Write `src/lib/github.ts` with a typed `fetchCommits(repo: string)` that throws on a non-OK response and includes the status in the message.
3. Create `src/components/ActivityFeed.tsx` (Client Component). Use `useQuery` with a key that includes the repo. Show: a skeleton while `isPending`, an error message with a **Retry** button on `isError`, the five latest commits otherwise (message, author, relative time), and a small "Updating…" note when `isFetching` and data is already shown.
4. Set `staleTime` to 60 seconds. Switch tabs and come back, and watch the *Network* tab to see when it refetches.
5. Test the failures. A wrong repo name (404) must show the error state with Retry. To simulate a network failure, use DevTools → *Network* → right-click the `api.github.com` request → *Block request URL*, then Retry. Separately, turn the network *Offline* and check that your widget shows "You're offline" (for `fetchStatus === "paused"`) instead of an endless skeleton. Note that GitHub allows 60 unauthenticated requests per hour per IP, so a 403 is possible. Make sure that case shows something sensible too.
6. Add a repo `<select>` (UI state) that changes the query key. Confirm switching back to a repo you already loaded shows its cached data instantly.
7. `npm run build`, commit: `site v2: activity feed with tanstack query`.

**Adapt it to your business:** point a similar widget at any public JSON source relevant to you (your own repo, a public status page, a feed of your updates).

## Understand it

1. What is the difference between UI state and server state? Give one example of each from site v2.
2. Why must `queryFn` throw when `res.ok` is false?
3. What is the difference between `isPending` and `isFetching`?
4. What does putting `owner` and `repo` in the `queryKey` do?

## Verify it

Ask an agent to *"show the user's data from this API with loading and error handling"*. Review:

- Did it write `useEffect` plus three `useState` calls for something Query does better, or did it use `useQuery`?
- Does the query function check `res.ok` and throw?
- Does the key contain every input the data depends on?
- Is the `QueryClient` created inside the provider (via `useState`) rather than at module level?
- Are loading, error and empty states all designed?

Break the API on purpose and see what the user sees.

## Ship it

Post a clip of the widget loading, then failing (a blocked request) and recovering with Retry. Caption: "three states, designed on purpose."

## Exercises

1. **Easy:** Add a "Refresh" button that calls `refetch()` and disables itself while `isFetching`.
2. **Medium:** Add a `useMutation` that "stars" a lesson (store it in `localStorage` through a fake async function), then invalidate a `["stars"]` query so a counter updates.
3. **Hard:** Move the first page of commits to a Server Component, pass it to the client as `initialData`, and explain what the visitor gains and what you now have to keep in sync.
