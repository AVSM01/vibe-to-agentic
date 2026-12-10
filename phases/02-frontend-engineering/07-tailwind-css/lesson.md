# Tailwind CSS

> Tailwind turns your design decisions into a vocabulary. Used well it keeps a site consistent; used badly it is inline styles with extra steps.

**Type:** Build
**Prerequisites:** p02-l06
**Time:** ~90 minutes

## The problem

In Phase 1 you wrote CSS by hand and applied taste decisions (spacing, type, contrast). As a site grows, hand-written CSS drifts: five slightly different greys, spacing that is 14px here and 15px there, and names nobody remembers. Agents amplify this because they invent a fresh value every time. Tailwind CSS gives a fixed set of small utility classes built from your design tokens, so the easy thing to write is also the consistent thing.

## The concept


**Explore it:** [interactive explainer](explainer.html). Open the file in your browser, or ask your tutor: "show me the explainer". It is a simplified model, so use it to see the idea, then build the real thing below.
**Utility classes.** Instead of naming a rule and writing CSS for it, you compose small single-purpose classes in the markup:

```tsx
<button className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2">
  Start lesson
</button>
```

Each class does one job from a shared scale: `px-4` is the fourth step of the spacing scale, `text-sm` a step of the type scale. The CSS they compile to is the box model, flexbox and grid you already know. Tailwind does not replace CSS knowledge; you still need it to know which class to reach for and why a layout breaks.

**Variants** put a condition in front of a class with a colon:

- state: `hover:`, `focus-visible:`, `disabled:`
- responsive, **mobile-first**: `md:flex-row` means "from the medium breakpoint upward"; no prefix means "every size"
- colour scheme: `dark:bg-zinc-900`
- reduced motion: `motion-reduce:transition-none`

They stack: `md:hover:bg-zinc-100`.

**Design tokens in Tailwind v4.** Current Tailwind is configured in CSS, not a JavaScript config file. Your stylesheet starts with:

```css
@import "tailwindcss";

@theme {
  --color-brand: oklch(0.55 0.2 275);
  --color-surface: oklch(0.99 0 0);
  --font-sans: "Inter", system-ui, sans-serif;
  --radius-card: 0.75rem;
}
```

Every variable in `@theme` becomes both a CSS variable and a set of utilities: `bg-brand`, `text-brand`, `rounded-card`. That is where your taste decisions from Phase 1, lesson 9 now live. One place to change a colour, everything follows. Tailwind v4 also finds the files to scan automatically.

**The big gotcha: Tailwind reads your code as text.** It looks for complete class names in your files and generates only those. This breaks:

```tsx
<div className={`bg-${color}-500`} />   // never generated: the full name never appears
```

Write the whole name, usually through a lookup:

```tsx
const tone = { good: "bg-emerald-600", bad: "bg-red-600" } as const;
<div className={tone[kind]} />
```

**Dark mode.** By default `dark:` follows the visitor's system setting. To add your own toggle, change the variant to key off a class on `<html>` (for example with `@custom-variant dark (&:where(.dark, .dark *));`) and toggle that class.

**Merging classes.** When a component accepts a `className` prop, conflicting utilities need resolving (`px-4` plus `px-6`). The common helper is:

```ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
```

**When not to use utilities.** Repeating the same twelve classes in ten places is a sign to extract a component (lesson 2), not to write a CSS class. Utilities in a component are the design system's implementation.

```mermaid
flowchart LR
  T["@theme tokens (your taste decisions)"] --> U[Utilities: bg-brand, rounded-card]
  U --> C[Components with className]
  C --> P[Pages]
```

## Build it

Restyle site v2 from your own design decisions.

1. Open `src/app/globals.css`. Confirm it starts with `@import "tailwindcss";` (create-next-app set this up). Delete the starter's `@media (prefers-color-scheme: dark)` block and the `font-family: Arial...` line on `body`, which would fight your tokens and your dark mode toggle. Add a `@theme` block with your tokens from Phase 1, lesson 9: one brand colour, a surface and text colour, a font stack and a card radius. Use the colours you actually chose, not the ones above.
2. Add the `cn` helper in `src/lib/cn.ts` (install `clsx` and `tailwind-merge`).
3. Restyle `LessonCard`, the header, the lesson page article and the search controls with utilities. Use at most one accent colour for the primary action. Keep text lines near 65 characters (`max-w-prose`).
4. Make it mobile-first: design the 360px layout first, then add `md:` and `lg:` prefixes. Check at 360px, 768px and 1280px.
5. Add dark mode with a toggle button in the header (a small Client Component) that sets a class on `<html>` and saves the choice in `localStorage`. To avoid a flash of the wrong theme on every load, also put a tiny inline script in the `<head>` of `layout.tsx` that reads the saved choice and sets the class before the page paints, and add `suppressHydrationWarning` to `<html>` (the script changes it before React hydrates). The effect-after-mount pattern from lesson 4 is right for most state, but it would flash light mode for every dark-mode visitor. Set `dark:` colours for the surface and text tokens.
6. Respect motion: any `transition` gets `motion-reduce:transition-none`.
7. Contrast check both themes with DevTools. Text must reach 4.5:1.
8. Run `npm run build`, compare before and after, commit: `site v2: tailwind design tokens and dark mode`.

**Adapt it to your business:** put your brand colour and font in `@theme` and restyle your own list from lesson 2 so a customer would recognise it as yours.

## Understand it

1. What does `md:flex-row` mean, and what happens below the `md` breakpoint?
2. Why does building a class name from a template string and a variable (such as `bg-` plus a colour name) fail to produce any CSS?
3. Where do your design decisions live in Tailwind v4, and what does a `--color-brand` variable generate?
4. When should repeated utility classes become a component?

## Verify it

Ask an agent to *"make the site look more modern"* with no other context. Review:

- Did it invent new colours, sizes (`text-[17px]`, `p-[13px]`) and shadows outside your tokens? Search for `[` in class names.
- Did it build class names with template strings that Tailwind cannot see?
- Does every interactive element keep a visible focus style, and does text still pass 4.5:1 contrast in dark mode?
- Is the layout mobile-first, or only fixed for desktop?

Then give it a better instruction naming your tokens ("use only colours from `@theme`") and compare the results.

## Ship it

Post a before/after of site v2 in light and dark, with the one-line list of design decisions you encoded in `@theme`.

## Exercises

1. **Easy:** Add a `shadow-card` token in `@theme` and use it on cards instead of a one-off shadow.
2. **Medium:** Build a `Badge` component with `variant` and `size` props, using a lookup object for class names and `cn` for the `className` override.
3. **Hard:** Add a second theme (for example a high-contrast one) by overriding the CSS variables under `[data-theme="contrast"]`, without changing any component code. Why does that work?
