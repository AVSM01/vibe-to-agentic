#!/usr/bin/env node
// Vibe to Agentic explainer bridge. Zero dependencies.
//
//   node bridge.mjs serve <explainer.html> [--out FILE] [--idle-minutes N]
//   node bridge.mjs wait [--out FILE] [--timeout SECONDS]
//
// While `wait` runs it keeps a marker file next to the reports file, and the page asks `serve`
// (GET /vta-status) whether anyone is listening, so it can tell the learner honestly.
//
// `serve` serves ONE file on 127.0.0.1 (random port, random token) and appends each report the
// page sends to a JSON-lines file. It serves nothing else, sends no CORS headers, allows only
// same-origin connections from the page, and exits after a stretch of inactivity.
// `wait` blocks until a new report line appears, prints it, and exits 0 (exit 2 on timeout).
import http from "node:http";
import { readFileSync, appendFileSync, mkdirSync, existsSync, statSync, writeFileSync, unlinkSync } from "node:fs";
import { randomBytes, timingSafeEqual } from "node:crypto";
import { dirname, join, resolve } from "node:path";

const MAX_BODY = 16 * 1024;
const args = process.argv.slice(2);
const cmd = args.shift();
function opt(name, dflt) {
  const i = args.indexOf(`--${name}`);
  if (i < 0) return dflt;
  const v = args[i + 1];
  args.splice(i, 2);
  return v;
}
const die = (msg, code = 1) => { console.error(msg); process.exit(code); };

if (cmd === "serve") serve();
else if (cmd === "wait") wait();
else die("usage: bridge.mjs serve <explainer.html> [--out FILE] [--idle-minutes N] | wait [--out FILE] [--timeout SECONDS]");

function serve() {
  const out = resolve(opt("out", ".vta/explainer-reports.jsonl"));
  const idleMs = Number(opt("idle-minutes", "120")) * 60000;
  const file = args[0];
  if (!file || !existsSync(file)) die(`explainer not found: ${file ?? "(none given)"}`);
  const waitFile = join(dirname(out), "waiting");
  const token = randomBytes(16).toString("hex");
  let port = 0;
  let last = Date.now();

  const CSP = "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'; img-src data:; base-uri 'none'; form-action 'none'";
  const send = (res, status, body = "", headers = {}) => {
    res.writeHead(status, { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...headers });
    res.end(body);
  };
  const same = (v) => v === `127.0.0.1:${port}` || v === `localhost:${port}`;
  const tokenOk = (given) => {
    const a = Buffer.from(String(given ?? ""));
    const b = Buffer.from(token);
    return a.length === b.length && timingSafeEqual(a, b);
  };

  const server = http.createServer((req, res) => {
    last = Date.now();
    if (!same(req.headers.host)) return send(res, 403);
    const path = new URL(req.url, "http://x").pathname;

    if (req.method === "GET" && path === "/vta-status") {
      const listening = existsSync(waitFile) && Date.now() - statSync(waitFile).mtimeMs < 3000;
      return send(res, 200, JSON.stringify({ listening }), { "Content-Type": "application/json" });
    }

    if (req.method === "GET" && path === "/") {
      let html = readFileSync(file, "utf8");
      const meta = `<meta name="vta-token" content="${token}">`;
      html = /<\/head>/i.test(html) ? html.replace(/<\/head>/i, `${meta}</head>`) : meta + html;
      return send(res, 200, html, { "Content-Type": "text/html; charset=utf-8", "Content-Security-Policy": CSP });
    }

    if (req.method === "POST" && path === "/vta-report") {
      const origin = req.headers.origin;
      if (origin && origin !== `http://127.0.0.1:${port}` && origin !== `http://localhost:${port}`) return send(res, 403);
      if (!tokenOk(req.headers["x-vta-token"])) return send(res, 403);
      if (Number(req.headers["content-length"] ?? 0) > MAX_BODY) return send(res, 413, "", { Connection: "close" });
      let size = 0;
      const chunks = [];
      let rejected = false;
      req.on("data", (c) => {
        if (rejected) return;
        size += c.length;
        if (size > MAX_BODY) { rejected = true; send(res, 413, "", { Connection: "close" }); req.destroy(); return; }
        chunks.push(c);
      });
      req.on("end", () => {
        if (rejected) return;
        let data;
        try { data = JSON.parse(Buffer.concat(chunks).toString("utf8")); } catch { return send(res, 400); }
        if (!data || typeof data.text !== "string" || typeof data.lesson !== "string" || data.lesson.length > 64) return send(res, 400);
        mkdirSync(dirname(out), { recursive: true });
        appendFileSync(out, JSON.stringify({ t: new Date().toISOString(), lesson: data.lesson, text: data.text }) + "\n");
        send(res, 204);
      });
      return;
    }
    send(res, 404);
  });

  server.listen(0, "127.0.0.1", () => {
    port = server.address().port;
    console.log(JSON.stringify({ url: `http://127.0.0.1:${port}/`, port, out }));
  });
  const timer = setInterval(() => { if (Date.now() - last > idleMs) { console.error("bridge: idle, shutting down"); process.exit(0); } }, 30000);
  timer.unref();
}

function wait() {
  const out = resolve(opt("out", ".vta/explainer-reports.jsonl"));
  const timeoutMs = Number(opt("timeout", "300")) * 1000;
  const start = existsSync(out) ? statSync(out).size : 0;
  const began = Date.now();
  const marker = join(dirname(out), "waiting");
  mkdirSync(dirname(out), { recursive: true });
  const touch = () => writeFileSync(marker, String(Date.now()));
  touch();
  const beat = setInterval(touch, 1000);
  process.on("exit", () => { clearInterval(beat); try { unlinkSync(marker); } catch { /* already gone */ } });
  const tick = setInterval(() => {
    const size = existsSync(out) ? statSync(out).size : 0;
    if (size > start) {
      process.stdout.write(readFileSync(out).subarray(start).toString("utf8"));
      clearInterval(tick);
      process.exit(0);
    }
    if (Date.now() - began > timeoutMs) { clearInterval(tick); process.exit(2); }
  }, 300);
}
