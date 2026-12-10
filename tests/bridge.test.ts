import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { spawn, spawnSync, type ChildProcess } from "node:child_process";
import { mkdtempSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import http from "node:http";

const BRIDGE = join(process.cwd(), "skills/vta-learn/bridge.mjs");
let dir: string, proc: ChildProcess, base: string, port: number, token: string, out: string;

function startServer(): Promise<{ url: string; port: number }> {
  return new Promise((resolve, reject) => {
    proc = spawn("node", [BRIDGE, "serve", join(dir, "explainer.html"), "--out", out], { cwd: dir });
    let buf = "";
    proc.stdout!.on("data", (d) => {
      buf += d;
      const line = buf.split("\n")[0];
      try { resolve(JSON.parse(line)); } catch { /* wait for more */ }
    });
    proc.on("error", reject);
    setTimeout(() => reject(new Error("bridge did not start")), 5000);
  });
}

function req(method: string, path: string, opts: { headers?: Record<string, string>; body?: string } = {}): Promise<{ status: number; headers: http.IncomingHttpHeaders; body: string }> {
  return new Promise((resolve, reject) => {
    const r = http.request({ host: "127.0.0.1", port, path, method, headers: opts.headers }, (res) => {
      let b = "";
      res.on("data", (d) => (b += d));
      res.on("end", () => resolve({ status: res.statusCode!, headers: res.headers, body: b }));
    });
    r.on("error", reject);
    if (opts.body) r.write(opts.body);
    r.end();
  });
}

const good = (text = "hello") => ({ "x-vta-token": token, "content-type": "text/plain" });

beforeAll(async () => {
  dir = mkdtempSync(join(tmpdir(), "vta-bridge-"));
  out = join(dir, ".vta", "reports.jsonl");
  writeFileSync(join(dir, "explainer.html"), "<!doctype html><html lang=\"en\"><head><title>x</title></head><body><main><h1>Hi</h1></main></body></html>");
  writeFileSync(join(dir, "secret.txt"), "do not serve");
  const info = await startServer();
  port = info.port; base = info.url;
  token = /name="vta-token" content="([0-9a-f]+)"/.exec((await req("GET", "/")).body)![1];
});
afterAll(() => { proc?.kill(); });

describe("bridge server", () => {
  it("serves the explainer on loopback with a token injected and a locked-down policy", async () => {
    expect(base).toMatch(/^http:\/\/127\.0\.0\.1:\d+\/$/);
    const r = await req("GET", "/");
    expect(r.status).toBe(200);
    expect(r.body).toContain("<h1>Hi</h1>");
    expect(token.length).toBeGreaterThanOrEqual(32);
    expect(r.headers["content-security-policy"]).toMatch(/default-src 'none'/);
    expect(r.headers["content-security-policy"]).toMatch(/connect-src 'self'/);
    expect(r.headers["access-control-allow-origin"]).toBeUndefined();
    expect(r.headers["cache-control"]).toMatch(/no-store/);
  });
  it("serves nothing but the explainer", async () => {
    for (const p of ["/secret.txt", "/../secret.txt", "/%2e%2e/secret.txt", "/etc/passwd", "/vta-report"]) {
      const r = await req("GET", p);
      expect(r.status, p).toBe(404);
      expect(r.body).not.toContain("do not serve");
    }
  });
  it("rejects a report without the token, or with a wrong one", async () => {
    const body = JSON.stringify({ lesson: "p01-l11", text: "x" });
    expect((await req("POST", "/vta-report", { headers: { "content-type": "text/plain" }, body })).status).toBe(403);
    expect((await req("POST", "/vta-report", { headers: { "x-vta-token": "0".repeat(32), "content-type": "text/plain" }, body })).status).toBe(403);
  });
  it("rejects a foreign Origin and a foreign Host", async () => {
    const body = JSON.stringify({ lesson: "p01-l11", text: "x" });
    expect((await req("POST", "/vta-report", { headers: { ...good(), origin: "https://evil.example" }, body })).status).toBe(403);
    expect((await req("POST", "/vta-report", { headers: { ...good(), host: "evil.example" }, body })).status).toBe(403);
    expect((await req("GET", "/", { headers: { host: "evil.example" } })).status).toBe(403);
  });
  it("rejects bodies over 16 KB and malformed JSON", async () => {
    const big = JSON.stringify({ lesson: "p01-l11", text: "x".repeat(17000) });
    expect((await req("POST", "/vta-report", { headers: good(), body: big })).status).toBe(413);
    expect((await req("POST", "/vta-report", { headers: good(), body: "not json" })).status).toBe(400);
    expect((await req("POST", "/vta-report", { headers: good(), body: JSON.stringify({ lesson: "a", text: 5 }) })).status).toBe(400);
  });
  it("appends accepted reports as one JSON line each", async () => {
    const r = await req("POST", "/vta-report", { headers: good(), body: JSON.stringify({ lesson: "p01-l11", text: "Event loop: A D C B" }) });
    expect(r.status).toBe(204);
    const lines = readFileSync(out, "utf8").trim().split("\n");
    const last = JSON.parse(lines[lines.length - 1]);
    expect(last.lesson).toBe("p01-l11");
    expect(last.text).toBe("Event loop: A D C B");
    expect(new Date(last.t).getTime()).toBeGreaterThan(0);
  });
});

describe("bridge wait", () => {
  it("prints the next report and exits 0", async () => {
    const waiter = spawn("node", [BRIDGE, "wait", "--out", out, "--timeout", "10"], { cwd: dir });
    let stdout = "";
    waiter.stdout.on("data", (d) => (stdout += d));
    await new Promise((r) => setTimeout(r, 700));
    await req("POST", "/vta-report", { headers: good(), body: JSON.stringify({ lesson: "p02-l03", text: "Sent after waiting" }) });
    const code: number = await new Promise((r) => waiter.on("close", r));
    expect(code).toBe(0);
    expect(stdout).toContain("Sent after waiting");
  });
  it("exits 2 when nothing arrives in time", () => {
    const r = spawnSync("node", [BRIDGE, "wait", "--out", out, "--timeout", "1"], { cwd: dir });
    expect(r.status).toBe(2);
  });
});

describe("bridge listener status", () => {
  const status = async () => JSON.parse((await req("GET", "/vta-status")).body);
  it("says nobody is listening until a wait is running, then when it stops", async () => {
    expect(await status()).toEqual({ listening: false });
    const waiter = spawn("node", [BRIDGE, "wait", "--out", out, "--timeout", "10"], { cwd: dir });
    await new Promise((r) => setTimeout(r, 900));
    expect(await status()).toEqual({ listening: true });
    await req("POST", "/vta-report", { headers: good(), body: JSON.stringify({ lesson: "p02-l03", text: "ends the wait" }) });
    await new Promise((r) => waiter.on("close", r));
    await new Promise((r) => setTimeout(r, 200));
    expect(await status()).toEqual({ listening: false });
  });
  it("answers status only on the loopback host, without CORS headers", async () => {
    expect((await req("GET", "/vta-status", { headers: { host: "evil.example" } })).status).toBe(403);
    const r = await req("GET", "/vta-status");
    expect(r.status).toBe(200);
    expect(r.headers["access-control-allow-origin"]).toBeUndefined();
  });
  it("does not leave a listening marker behind after a timed-out wait", async () => {
    spawnSync("node", [BRIDGE, "wait", "--out", out, "--timeout", "1"], { cwd: dir });
    expect(await status()).toEqual({ listening: false });
  });
});

describe("bridge usage", () => {
  it("refuses to start without an explainer file", () => {
    const r = spawnSync("node", [BRIDGE, "serve", join(dir, "missing.html")], { cwd: dir });
    expect(r.status).not.toBe(0);
    expect(existsSync(join(dir, "missing.html"))).toBe(false);
  });
});
