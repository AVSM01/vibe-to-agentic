# shadcn/ui and accessible components

> Building a dialog that works for everyone is hard. shadcn/ui hands you the finished code, and with it, the responsibility for it.

**Type:** Build
**Prerequisites:** p02-l07
**Time:** ~90 minutes

## The problem

A modal dialog sounds simple. A correct one must trap focus inside while open, return focus to the trigger when closed, close on Escape, label itself for screen readers, stop the page behind it from scrolling and announce itself properly. A tabs widget needs arrow-key navigation and the right ARIA roles. Writing these by hand takes days and agents often get them subtly wrong. In Phase 1 you learned why this matters. Now you need a way to get it right without building it from scratch.

## The concept


**Explore it:** [interactive explainer](explainer.html). Open the file in your browser, or ask your tutor: "show me the explainer". It is a simplified model, so use it to see the idea, then build the real thing below.
**Headless primitives** are libraries that implement the behaviour and accessibility of common widgets (dialog, tabs, dropdown, tooltip) with no styling. Radix UI and Base UI are two well-known ones.

**shadcn/ui** is not a package you install and import. It is a collection of well-designed, accessible components that a command-line tool **copies into your project**, already styled with Tailwind and built on a primitive library:

```bash
npx shadcn@latest init          # sets up components.json, a cn helper and CSS variables
npx shadcn@latest add button dialog tabs command
```

Now `src/components/ui/button.tsx` and friends are *your files*. You can read, edit and delete them. That is the point, and it is also the trade-off.

| You gain | You take on |
| --- | --- |
| Accessible behaviour you did not write | Reading and understanding the copied code |
| Full control over markup and style | Updating components yourself when upstream improves |
| No version lock-in to a UI library | Keeping edits from breaking behaviour (e.g. removing a focus style) |

**What the CLI changes.** `init` writes `components.json` (your style and path settings), creates a `cn` helper (usually in `src/lib/utils.ts`) and adds CSS variables for colours to `globals.css`. Read that diff. It may overlap with the tokens you made in lesson 7: keep your tokens as the source of truth and map the shadcn variables to them rather than running two palettes. Components can be generated on Radix or on Base UI, depending on your setup, so when you copy snippets from a tutorial, make sure they match the primitive library your project uses.

**Composition.** shadcn components are small pieces you assemble:

```tsx
<Dialog>
  <DialogTrigger asChild><Button>Search lessons</Button></DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Search</DialogTitle>
      <DialogDescription>Find a lesson by title or topic.</DialogDescription>
    </DialogHeader>
    {/* your content */}
  </DialogContent>
</Dialog>
```

(`asChild` is how Radix-based components pass behaviour to your own element; Base UI-based ones use a `render` prop instead. Follow what your generated files use.)

`DialogTitle` is not decoration. The primitive uses it to label the dialog for screen readers. Removing it to "clean up" the design breaks accessibility, and the console will warn you.

**A command palette** (`command` component) is a searchable list in a dialog, opened with a keyboard shortcut. It is a good example of why not to hand-roll: it needs focus management, filtering, arrow-key selection and live announcements.

**Test accessibility, do not assume it.** Tabbing through the page, using only the keyboard, and running an automated checker such as Lighthouse or axe catches the most common mistakes. Neither replaces trying a screen reader once.

```mermaid
flowchart LR
  P["Headless primitive: behaviour + ARIA"] --> S["shadcn component: + Tailwind styling"]
  S --> Y["Copied into your repo: you own it"]
  Y --> A["Your pages"]
```

## Build it

Add a search dialog and tabs to site v2.

1. Run `npx shadcn@latest init` in `site-v2`. Read the diff to `globals.css` and `components.json`. The generated components import `cn` from `@/lib/utils` (see `aliases.utils` in `components.json`), so keep that one, delete your lesson 7 `cn.ts` and fix your imports. Also note that init may add its own `@custom-variant dark` line; keep only one definition.
2. Add components: `npx shadcn@latest add button dialog tabs command`. Open each generated file and find: the focus ring style, the `DialogTitle` requirement, where `cn` is used.
3. Map the shadcn colour variables onto your lesson 7 tokens, so the components match site v2 in light and dark.
4. Build `src/components/SearchDialog.tsx` (Client Component) using `CommandDialog`. Items are lessons from your curriculum, grouped by phase. Choosing one navigates with `useRouter().push(...)` and closes the dialog.
5. Open it with a header button and with `Ctrl+K` / `Cmd+K` (a `keydown` listener in an effect, with cleanup, as in lesson 4). Ensure the shortcut does not fire while someone types in another input.
6. Use `Tabs` on the lesson page to switch between "Lesson", "Quiz" and "Notes" panels. Only "Lesson" has content for now.
7. Test with the keyboard only: open the dialog, type, arrow to a result, press Enter; press Escape; confirm focus returns to the button. Run Lighthouse accessibility.
8. `npm run build`, commit: `site v2: shadcn search dialog and tabs`.

**Adapt it to your business:** use the same dialog pattern for your own "quick find" (services, menu items, FAQs).

## Understand it

1. How is shadcn/ui different from installing a normal component library?
2. Name three things a correct modal dialog must do that a plain `<div>` with `position: fixed` does not.
3. Why is `DialogTitle` required even if your design already shows a heading?
4. What new responsibility do you have for a component that was copied into your repo?

## Verify it

Ask an agent to *"add a settings modal"*. Review it:

- Did it use the dialog primitive, or hand-build `div`s with `useState` and `z-index`?
- Does the dialog have a title and description? Does Escape close it and return focus?
- Can you tab out of it into the page behind? (It should not be possible.)
- Did it remove focus outlines, or leave `outline-none` without a replacement?

Test with the keyboard, then fix anything that fails.

## Ship it

Post a short clip of the command palette opened with the keyboard, plus one sentence on what you did not have to build.

## Exercises

1. **Easy:** Add a tooltip to the dark mode toggle and confirm it appears on keyboard focus, not only on hover.
2. **Medium:** Read the generated `button.tsx` and add a new `variant` for a destructive action, using the existing pattern.
3. **Hard:** Write down every file the CLI added or changed in this lesson, and explain which of them you now maintain and which still come from a package.
