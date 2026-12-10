# How the internet works

> A web page is a conversation: ask for an address, open a line, send a request, get a response.

**Type:** Learn
**Prerequisites:** p01-l01
**Time:** ~60 minutes

## The problem

Your site works locally but not after deploy. An API call fails with a CORS error. A domain you bought "isn't working yet". The agent says "it's a DNS propagation issue" or "the server returned 502". Each of these is a specific step in the journey of a request. If you can picture the journey, you can find which step broke — and check whether the agent's explanation fits.

## The concept


**Explore it:** [interactive explainer](explainer.html). Open the file in your browser, or ask your tutor: "show me the explainer". It is a simplified model, so use it to see the idea, then build the real thing below.
When you type `https://example.com/lessons` and press Enter:

```mermaid
sequenceDiagram
  participant B as Browser
  participant D as DNS
  participant S as Server
  B->>D: What's the IP address of example.com?
  D-->>B: 203.0.113.10 (an example address)
  B->>S: Open a connection (TCP), then agree on encryption (TLS)
  B->>S: GET /lessons (HTTP request)
  S-->>B: 200 OK + HTML (HTTP response)
  B->>S: GET /style.css, GET /app.js (more requests)
  S-->>B: 200 OK + files
  Note over B: Browser builds and paints the page
```

1. **DNS** — the phone book. Turns a name (`example.com`) into an IP address (a number computers route to). When you change DNS records, other computers keep old answers for a while; that's "propagation".
2. **TCP** — opens a reliable line between your computer and the server, so data arrives complete and in order.
3. **TLS** — the S in HTTPS. Encrypts the line so nobody in between can read or change it.
4. **HTTP** — the language spoken on the line. A **request** has a method (`GET` to read, `POST` to send, `PUT`/`PATCH` to change, `DELETE` to remove), a path (`/lessons`), headers (extra info) and sometimes a body. A **response** has a status code, headers and a body.

Status codes come in families — learn the families and you can read any of them:

| Range | Meaning | Common ones |
|---|---|---|
| 2xx | It worked | 200 OK, 201 Created |
| 3xx | Look elsewhere | 301 moved permanently, 304 not modified (use your cache) |
| 4xx | You (the client) did something wrong | 400 bad request, 401 not logged in, 403 not allowed, 404 not found |
| 5xx | The server failed | 500 server error, 502 bad gateway, 503 unavailable |

A page is rarely one request. The HTML asks for CSS, JavaScript, images and fonts, and each is its own request. That's why page speed is mostly about how many requests you make and how big they are.

## Build it

1. **Trace a real request.** Open any site in Chrome, press F12 → *Network*, then reload. Click the first request (the HTML document) and find: the method, the status code, the response headers, and the time spent waiting.
2. **Count the requests.** At the bottom of the Network tab, note how many requests the page made and how much data it transferred.
3. **Ask DNS yourself.** In a terminal: `nslookup github.com`. You'll see the IP address your computer will connect to.
4. **Make a request without a browser.** Run `curl -I https://github.com`. `-I` asks for headers only. Find the status code and the `content-type` header.
5. **Save your evidence.** In the Network tab, right-click → *Save all as HAR* and store it in `notes/`. Write a `notes/day-005.md` entry walking through one request step by step: DNS, connection, request, response.

**Adapt it to your business:** open your business's competitors' websites. How many requests does each make? Which loads fastest on your phone? Note it — you'll compare against your own site later.

## Understand it

1. You bought a domain and pointed it at your server ten minutes ago. Some people see the new site and some see an error. Which step explains this?
2. What's the difference between a 401 and a 403?
3. A 502 appears. Is the problem more likely in your browser code or on the server side? Why?

## Verify it

Ask an agent: *"My site shows a 404 for /lessons after deploying. What's wrong?"* Agents often answer with a long list of guesses. Judge the answer:

- Which of its guesses match what a 404 actually means (the server answered, but has nothing at that path)?
- Which guesses can you rule out because they'd produce a different status code?

Rewrite the agent's answer as a short, ordered checklist using only the guesses that fit a 404.

## Ship it

Post a screenshot of a Network tab trace with the steps labelled. "Here's what happens when you open a website" posts do well because most people never look.

## Exercises

1. **Easy:** Write the status code family for: page not found, login required, server crashed, item created.
2. **Medium:** Use `curl -v https://example.com` and identify the TLS handshake and the HTTP request in the output.
3. **Hard:** Explain, in one paragraph, why loading 40 small files can be slower than loading 4 bigger ones, even when the total size is the same.
