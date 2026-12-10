import { readFileSync } from "node:fs";

const MAX_BYTES = 40 * 1024;
const BLOCK_START = "/*vta-bridge:start*/";
const BLOCK_END = "/*vta-bridge:end*/";

/** The canonical share-with-tutor script block every explainer must carry unchanged. */
export function bridgeClientBlock(): string {
  return readFileSync(new URL("./vta-bridge-client.js", import.meta.url), "utf8").trim();
}


/** Validate a lesson's explainer.html: one self-contained, accessible, offline page. Returns errors prefixed with `path`. */
export function validateExplainer(html: string, path: string): string[] {
  const errors: string[] = [];
  const err = (m: string) => errors.push(`${path}: ${m}`);

  // The share block is the only code allowed to talk to the tutor bridge, and it must be byte-identical.
  const canon = bridgeClientBlock();
  const bs = html.indexOf(BLOCK_START);
  const be = html.indexOf(BLOCK_END);
  const hasBlock = bs >= 0 && be > bs && html.slice(bs, be + BLOCK_END.length) === canon;
  if (!hasBlock) err("needs the unmodified share block from scripts/lib/vta-bridge-client.js (generate pages from the template; do not edit the block)");
  const htmlNoBlock = hasBlock ? html.slice(0, bs) + html.slice(be + BLOCK_END.length) : html;
  if (!/<meta[^>]*name=["']vta-lesson["'][^>]*content=["'][^"']+["']/i.test(html)) err('needs <meta name="vta-lesson" content="(lesson id)"> so shared reports name their lesson');

  if (Buffer.byteLength(html, "utf8") > MAX_BYTES) err("is larger than 40 KB; keep explainers small and self-contained");
  if (!/<html[^>]*\slang=["'][a-z-]+["']/i.test(html)) err('<html> needs a lang attribute, for example lang="en"');
  if (!/<title>\s*\S[^<]*<\/title>/i.test(html)) err("needs a non-empty <title>");
  if (!/<meta[^>]*name=["']viewport["']/i.test(html)) err("needs a viewport meta tag");
  if (!/<main[\s>]/i.test(html)) err("needs a <main> landmark (write <main>)");
  if ((html.match(/<h1[\s>]/gi) ?? []).length !== 1) err("needs exactly one <h1>");
  if (!/<noscript>\s*\S/i.test(html)) err("needs a <noscript> text alternative that states the idea in words");
  if (!/prefers-reduced-motion/i.test(html)) err("must respect prefers-reduced-motion (add a media query or a matchMedia check)");
  if (!/<(button|input|select|textarea)[\s>]/i.test(html) && !/(?:createElement|\bh)\(\s*["'](?:button|input|select|textarea)["']/i.test(htmlNoBlock)) err("needs at least one real control (button or input), not clickable divs");

  const css = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join("\n");
  if (!/:focus-visible/.test(css)) err("needs a visible keyboard focus style (:focus-visible)");
  if (/outline\s*:\s*(?:none|0)\b/i.test(css)) err("removes the focus outline; keep a visible focus indicator");
  if (/transition\s*:\s*all\b/i.test(css)) err("uses transition: all; list the properties that change");
  if (/user-scalable\s*=\s*(?:no|0)|maximum-scale\s*=\s*1(?![\d.])/i.test(html)) err("blocks zoom in the viewport meta; people must be able to zoom");
  if (!/<meta[^>]*name=["']color-scheme["']/i.test(html) && !/(?<![-\w])color-scheme\s*:/i.test(css)) err("declares no color-scheme (meta or CSS), so dark mode controls render wrongly");
  const scriptsAll = [...htmlNoBlock.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]).join("\n");
  if (!/@keyframes\b|transition\s*:\s*(?!none)[a-z]|\.animate\s*\(/i.test(css + "\n" + scriptsAll))
    err("has no motion; add a CSS transition, @keyframes or element.animate() so changes and flows are animated (with a reduced-motion fallback)");
  for (const m of css.matchAll(/transition\s*:\s*([^;}]+)/gi)) {
    for (const part of m[1].split(",")) {
      const prop = part.trim().split(/\s+/)[0].toLowerCase();
      if (/^(?:width|height|top|left|right|bottom|margin|padding|inset|max-width|max-height|min-width|min-height|flex|gap)(?:-|$)?/.test(prop) && prop !== "none")
        err(`animates "${prop}" in a transition; animate only transform and opacity (plus colours) so nothing reflows`);
    }
  }
  const markup = html.replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, "");
  const labelled = [...markup.matchAll(/<label[^>]*>[\s\S]*?<\/label>/gi)].map((m) => m[0]);
  const forIds = new Set([...markup.matchAll(/<label[^>]*\sfor=["']([^"']+)["']/gi)].map((m) => m[1]));
  for (const m of markup.matchAll(/<(input|select|textarea)\b[^>]*>/gi)) {
    const tag = m[0];
    if (/type=["'](?:hidden|submit|button|reset)["']/i.test(tag)) continue;
    const id = /\sid=["']([^"']+)["']/i.exec(tag)?.[1];
    const inside = labelled.some((l) => l.includes(tag));
    if (!/aria-label(?:ledby)?=/i.test(tag) && !inside && !(id && forIds.has(id))) {
      err(`a ${m[1]} has no label; add <label>, for/id or aria-label (${tag.slice(0, 40)})`);
      break;
    }
  }

  if (/\b(?:src|href|action)=["']\s*(?:https?:)?\/\//i.test(html) || /@import\s+(?:url\()?["']?\s*(?:https?:)?\/\//i.test(html) || /url\(\s*["']?\s*(?:https?:)?\/\//i.test(html))
    err("loads an external resource; explainers must work offline with no network");
  const scripts = [...htmlNoBlock.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]).join("\n");
  if (/\bfetch\s*\(|\bXMLHttpRequest\b|\bWebSocket\b|\bEventSource\b|sendBeacon\s*\(/.test(scripts)) err("makes a network call in its script; explainers must not use the network");
  if (/\beval\s*\(|new\s+Function\s*\(|document\.write\s*\(/.test(scripts)) err("uses eval, new Function or document.write");
  return errors;
}

/** True when a lesson's markdown links to its explainer. */
export function lessonLinksExplainer(markdown: string): boolean {
  return /\]\(explainer\.html\)/.test(markdown);
}
