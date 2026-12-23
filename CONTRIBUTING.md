# Contributing to ALAIS

Thanks for helping make ALAIS better. This project is intentionally small,
local-first and dependency-light — contributions that keep it that way are the
easiest to merge.

## Ground rules

- **Local-first.** Tools must process data in the browser. No analytics, no
  trackers, no network calls with user content.
- **No placeholder UI.** Every button must work; every tool must handle empty,
  invalid and oversized input gracefully.
- **Accessible by default.** Every control needs an accessible name, visible
  focus, and a tap target of at least 36×36 px on phones.
- **Monochrome design.** Pure black/charcoal/white/silver. Color only where it
  is functional (palette swatches, validation states).

## Getting started

```bash
git clone https://github.com/<your-username>/alais.git
cd alais
npm install
npm run dev
```

## Adding a tool

1. Implement it in `src/tools-a.tsx` or `src/tools-b.tsx`
   (or a new `tools-*.tsx` module) as a self-contained component.
2. Register it in the `TOOLS` array in `src/App.tsx` with a name,
   tagline, search keywords and a Lucide icon.
3. Persist user input with the `useStored` helper from `src/shared.tsx`
   so drafts survive reloads.
4. Test it at phone width and desktop width, in light and dark mode, with
   empty and invalid input.

Before opening a PR, run `npm run build` and, if the UI changed,
refresh the standalone build: `cp dist/index.html docs/index.html`.

## Pull requests

- One tool or fix per PR; describe what changed and how you tested it.
- Keep the diff focused — no drive-by reformatting.
- Update `CHANGELOG.md` under **Unreleased**.

## Reporting bugs

Open an issue with: the tool, what you typed, what you expected, what
happened, and your browser/device. Screenshots help a lot.

## Code style

- TypeScript strict mode; no `any` without a comment explaining why.
- Small components, descriptive names, comments only where the *why* is not
  obvious from the code.
