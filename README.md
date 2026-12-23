<p align="center">
  <img src="docs/logo.png" alt="ALAIS logo" width="160" height="160" />
</p>

# ALAIS

**Intelligence meets creativity.**

Eight sharp instruments for developers, students and designers — free, private, and entirely in your browser. An open-source developer toolkit with a premium dark-cinematic identity: pure black, silver-white type, and nothing in your way.

ALAIS is a premium dark-cinematic toolkit that formats JSON, generates QR codes,
builds color palettes, edits Markdown, prototypes HTML/CSS/JS, counts words,
converts units and keeps your favorite code snippets close. Everything is
processed **locally on your device**: no accounts, no uploads, no tracking.

![License: MIT](https://img.shields.io/badge/license-MIT-black)
![Tools](https://img.shields.io/badge/tools-8-black)
![Privacy](https://img.shields.io/badge/processed%20locally-100%25-black)

## Features

| # | Tool | What it does |
|---|------|--------------|
| 1 | **JSON Formatter & Validator** | Instant validation with line/column errors, formatting, minifying, key sorting, indent control, structure stats, copy & `.json` download |
| 2 | **QR Code Generator** | URL, text, Wi-Fi, email and WhatsApp codes; custom colors, sizes up to 2048 px, error-correction levels, PNG & SVG export |
| 3 | **Color Palette Generator** | Analogous, complementary, triadic, monochromatic and warm-ramp schemes; lock colors, WCAG contrast readout, CSS-variable & Tailwind export, saved palettes |
| 4 | **Markdown Editor** | Live preview, formatting toolbar, write/split/preview modes, copy-as-HTML, `.md` & `.html` export, autosave |
| 5 | **Code Playground** | HTML/CSS/JS editor with sandboxed live preview, captured console, starter templates, auto-run and single-file HTML export |
| 6 | **Word & Character Counter** | Words, characters, sentences, paragraphs, reading/speaking time, keyword frequency, case transforms |
| 7 | **Unit Converter** | Length, weight, temperature, data size, time, speed, area and volume — with a full conversion table per category |
| 8 | **Snippets Library** | Curated JavaScript, TypeScript, CSS, Python, Git, SQL, HTML and C snippets; search, favorites, and your own saved snippets |

Plus: global tool **search** (press `/`), **favorites** and **recently used**
tools, **light & dark mode**, full keyboard and screen-reader accessibility,
and a responsive layout for phone, tablet and desktop.

## Screenshots

![ALAIS dashboard](docs/screenshots/dashboard.png)

| Dashboard (dark) | Mobile |
|---|---|
| ![Dashboard](docs/screenshots/dashboard.png) | ![Mobile](docs/screenshots/mobile.png) |

## Getting started

### Option 1 — No install (standalone)

Open [`docs/index.html`](docs/index.html) in any modern browser. It is a
single self-contained file: no server, no build step, works offline after
the fonts load. The same file powers GitHub Pages — enable **Settings →
Pages → Deploy from branch → `main` / `/docs`** in your fork.

### Option 2 — Development

Prerequisites: [Node.js](https://nodejs.org) 20+ (or [Bun](https://bun.sh) 1.1+).

```bash
git clone https://github.com/<your-username>/alais.git
cd alais
npm install
npm run dev        # local dev server with hot reload
```

### Production build

```bash
npm run build      # typecheck + single-file build into dist/index.html
cp dist/index.html docs/index.html   # refresh the committed standalone build
```

ALAIS has **no backend by design**: preferences, favorites, recents, drafts
and custom snippets are kept in the browser's `localStorage`, and every tool
computes locally on your device.

## Project structure

```
alais/
├── index.html               # Vite entry
├── package.json
├── vite.config.ts           # React + Tailwind + single-file build
├── tsconfig.json
├── src/
│   ├── main.tsx             # App entry point
│   ├── App.tsx              # Shell, dashboard, search, favorites, theme
│   ├── tools-a.tsx          # JSON, QR, Palettes, Markdown
│   ├── tools-b.tsx          # Playground, Counter, Converter, Snippets
│   ├── shared.tsx           # Storage, clipboard, download, UI primitives
│   ├── globals.d.ts         # Local type declarations (qrcode)
│   └── theme.css            # Design tokens, light/dark themes
├── public/
│   └── logo.png             # Official ALAIS logo (silver A on pure black)
├── docs/
│   ├── index.html           # Committed standalone build (GitHub Pages)
│   ├── logo.png             # Logo for README, Pages favicon & social cards
│   └── screenshots/
├── .github/workflows/ci.yml
├── README.md
├── CONTRIBUTING.md
├── CHANGELOG.md
└── LICENSE                  # MIT
```

## Design

Premium dark cinematic interface: pure black and charcoal surfaces, silver-white
typography (Space Grotesk + IBM Plex Mono), hairline borders and restrained
motion. Light mode inverts to porcelain white with black type. Color appears
only where it is functional — inside the palette tool and validation states.

## Privacy

- All processing happens in the browser; nothing you type is uploaded.
- Preferences, favorites, recents, drafts and custom snippets live in
  `localStorage` on your device and can be cleared with your browser data.
- The playground runs your code in a sandboxed frame.

## Contributing

Contributions are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).

## Changelog

See [CHANGELOG.md](CHANGELOG.md).

## License

[MIT](LICENSE) — free to use, modify and distribute.
