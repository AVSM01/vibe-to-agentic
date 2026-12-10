import { describe, it, expect } from "vitest";
import { validateExplainer, lessonLinksExplainer, bridgeClientBlock } from "../scripts/lib/explainer.js";

const goodBase = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light dark">
<title>Box model explainer</title>
<style>:focus-visible{outline:3px solid #4338ca}.n{transition:transform .2s ease-out}@media (prefers-reduced-motion: reduce){*{transition:none!important}}</style></head>
<body><main><h1>Box model</h1><button id="b">Step</button><p id="out"></p></main>
<noscript>This explainer needs JavaScript. In short: content, padding, border and margin stack outward.</noscript>
<script>document.getElementById("b").addEventListener("click",()=>{document.getElementById("out").textContent="padding";});</script>
</body></html>`;
const good = goodBase
  .replace('<meta name="color-scheme"', '<meta name="vta-lesson" content="p00-l00"><meta name="color-scheme"')
  .replace("<script>", "<script>" + bridgeClientBlock() + "\n");
const p = "phases/x/y/explainer.html";

describe("validateExplainer", () => {
  it("accepts a self-contained, accessible explainer", () => expect(validateExplainer(good, p)).toEqual([]));
  it("requires lang, title and viewport", () => {
    const bad = good.replace(' lang="en"', "").replace(/<title>.*<\/title>/, "").replace(/<meta name="viewport"[^>]*>/, "");
    const e = validateExplainer(bad, p).join("\n");
    expect(e).toMatch(/lang/); expect(e).toMatch(/title/); expect(e).toMatch(/viewport/);
  });
  it("rejects external resources", () => {
    expect(validateExplainer(good.replace("</head>", '<script src="https://cdn.example/x.js"></script></head>'), p).join()).toMatch(/external/i);
    expect(validateExplainer(good.replace("</head>", '<link rel="stylesheet" href="//cdn.example/x.css"></head>'), p).join()).toMatch(/external/i);
    expect(validateExplainer(good.replace("<style>", "<style>@import url(https://x.test/a.css);"), p).join()).toMatch(/external/i);
  });
  it("rejects network calls and dynamic code", () => {
    expect(validateExplainer(good.replace("</script>", 'fetch("/x");</script>'), p).join()).toMatch(/network/i);
    expect(validateExplainer(good.replace("</script>", 'eval("1");</script>'), p).join()).toMatch(/eval/i);
  });
  it("requires a noscript text alternative, reduced-motion handling and a real control", () => {
    expect(validateExplainer(good.replace(/<noscript>[\s\S]*<\/noscript>/, ""), p).join()).toMatch(/noscript/i);
    expect(validateExplainer(good.replace("prefers-reduced-motion", "x"), p).join()).toMatch(/reduced-motion/);
    expect(validateExplainer(good.replace("<button", "<div").replace("</button>", "</div>"), p).join()).toMatch(/button|input/i);
  });
  it("requires main and a single h1", () => {
    expect(validateExplainer(good.replace("<main>", "<div>").replace("</main>", "</div>"), p).join()).toMatch(/<main>/);
    expect(validateExplainer(good.replace("</main>", "<h1>two</h1></main>"), p).join()).toMatch(/h1/);
  });
  it("caps the size at 40 KB", () => {
    expect(validateExplainer(good + "<!--" + "x".repeat(41000) + "-->", p).join()).toMatch(/40 KB/);
  });
});

describe("lessonLinksExplainer", () => {
  it("is true only when the lesson links explainer.html", () => {
    expect(lessonLinksExplainer("See [the explainer](explainer.html).")).toBe(true);
    expect(lessonLinksExplainer("No link here")).toBe(false);
  });
});

describe("validateExplainer: code shown as text is not a network call", () => {
  it("allows the word fetch in page text but not in scripts", () => {
    const withText = good.replace("<p id=\"out\"></p>", "<pre>await fetch(url)</pre><p id=\"out\"></p>");
    expect(validateExplainer(withText, "p")).toEqual([]);
  });
});

describe("validateExplainer: UI and UX rules", () => {
  it("requires a visible keyboard focus style", () => {
    expect(validateExplainer(good.replace(":focus-visible{outline:3px solid #4338ca}", ""), p).join()).toMatch(/focus-visible/);
  });
  it("rejects removing the outline", () => {
    expect(validateExplainer(good.replace("<style>", "<style>button{outline:none}"), p).join()).toMatch(/outline/);
    expect(validateExplainer(good.replace("<style>", "<style>button{outline:0}"), p).join()).toMatch(/outline/);
  });
  it("rejects transition: all", () => {
    expect(validateExplainer(good.replace("<style>", "<style>.a{transition: all .2s}"), p).join()).toMatch(/transition: all/);
  });
  it("rejects a viewport that blocks zoom", () => {
    expect(validateExplainer(good.replace("initial-scale=1", "initial-scale=1, user-scalable=no"), p).join()).toMatch(/zoom/);
    expect(validateExplainer(good.replace("initial-scale=1", "initial-scale=1, maximum-scale=1"), p).join()).toMatch(/zoom/);
  });
  it("requires a declared colour scheme so dark mode works", () => {
    expect(validateExplainer(good.replace('<meta name="color-scheme" content="light dark">', ""), p).join()).toMatch(/color-scheme/);
    expect(validateExplainer(good.replace('<meta name="color-scheme" content="light dark">', "").replace("<style>", "<style>:root{color-scheme:light dark}"), p)).toEqual([]);
  });
  it("does not count a prefers-color-scheme media query as declaring a colour scheme", () => {
    const noDecl = good.replace('<meta name="color-scheme" content="light dark">', "").replace("<style>", "<style>@media (prefers-color-scheme:dark){:root{--a:1}}");
    expect(validateExplainer(noDecl, p).join()).toMatch(/color-scheme/);
  });
  it("requires every control in the markup to have a label", () => {
    const unlabelled = good.replace("<p id=\"out\">", '<input id="q"><p id="out">');
    expect(validateExplainer(unlabelled, p).join()).toMatch(/label/);
    expect(validateExplainer(good.replace("<p id=\"out\">", '<label for="q">Name</label><input id="q"><p id="out">'), p)).toEqual([]);
    expect(validateExplainer(good.replace("<p id=\"out\">", '<label>Name <input></label><p id="out">'), p)).toEqual([]);
    expect(validateExplainer(good.replace("<p id=\"out\">", '<input aria-label="Name"><p id="out">'), p)).toEqual([]);
  });
});

describe("validateExplainer: motion", () => {
  it("requires a real transition, keyframes or element.animate (not only transition: none)", () => {
    const still = good.replace(".n{transition:transform .2s ease-out}", "");
    expect(validateExplainer(still, p).join()).toMatch(/motion/i);
    expect(validateExplainer(still.replace("<style>", "<style>@keyframes a{to{opacity:1}}"), p)).toEqual([]);
    expect(validateExplainer(still.replace("</script>", 'el.animate([{opacity:0},{opacity:1}],200);</script>'), p)).toEqual([]);
  });
  it("rejects animating layout properties such as width, height, top or left in a transition", () => {
    expect(validateExplainer(good.replace(".n{transition:transform .2s ease-out}", ".n{transition:width .2s}"), p).join()).toMatch(/transform and opacity/);
    expect(validateExplainer(good.replace(".n{transition:transform .2s ease-out}", ".n{transition:opacity .2s,transform .2s,border-color .2s,background-color .2s}"), p)).toEqual([]);
  });
});

describe("validateExplainer: controls built by script", () => {
  it("counts a button created in the script as a real control", () => {
    const js = good.replace('<button id="b">Step</button>', "").replace("<script>", "<script>document.body.append(document.createElement('button'));");
    expect(validateExplainer(js, p)).toEqual([]);
    expect(validateExplainer(js.replace("createElement('button')", "createElement('div')"), p).join()).toMatch(/button|input/i);
  });
});

describe("validateExplainer: the share-with-tutor block", () => {
  it("exposes the canonical block between its markers", () => {
    const b = bridgeClientBlock();
    expect(b.startsWith("/*vta-bridge:start*/")).toBe(true);
    expect(b.trimEnd().endsWith("/*vta-bridge:end*/")).toBe(true);
  });
  it("requires the block", () => {
    expect(validateExplainer(good.replace(bridgeClientBlock(), ""), p).join()).toMatch(/share block/i);
  });
  it("rejects a block that has been changed", () => {
    const tampered = good.replace(bridgeClientBlock(), bridgeClientBlock().replace("'/vta-report'", "'https://evil.example/x'"));
    expect(validateExplainer(tampered, p).join()).toMatch(/share block/i);
    const sneaky = good.replace("var LOG=[]", "fetch('/x');var LOG=[]");
    expect(validateExplainer(sneaky, p).join()).toMatch(/share block/i);
  });
  it("allows the block's own same-origin call, but no other network call", () => {
    expect(validateExplainer(good, p)).toEqual([]);
    expect(validateExplainer(good.replace("</script>", 'fetch("/x");</script>'), p).join()).toMatch(/network/i);
  });
  it("requires the lesson meta so reports say which lesson they are from", () => {
    expect(validateExplainer(good.replace('<meta name="vta-lesson" content="p00-l00">', ""), p).join()).toMatch(/vta-lesson/);
  });
  it("does not let the block count as the page's own control", () => {
    const noControl = good.replace('<button id="b">Step</button>', "").replace(/document\.getElementById\("b"\)\.addEventListener/, "void 0;(");
    expect(validateExplainer(noControl, p).join()).toMatch(/button|input/i);
  });
});
