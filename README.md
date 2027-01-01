# Beyond the Lock

**A Digital Story About Self-Reported Facebook Privacy Practices and Perceptions Among 146 Students at Khulna University, Bangladesh (November 2022).**

Built with **Next.js (App Router, JavaScript)** and **Tailwind CSS v4**, zero heavy animation dependencies, full bilingual (`EN | বাংলা`) support, keyboard-operable navigation and dialog controls, custom editorial SVG visualizations, and Archival Research Receipts for Tables 1–10. The profile simulator and platform layer are conceptual illustrations, not live Facebook interfaces or observed platform data.

## Run Locally in VS Code

1. Unzip this folder and open `beyond-the-lock` in **VS Code**.
2. Open the integrated terminal (`Ctrl + ~` or `Cmd + ~`).
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the local server:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000).

## Project Architecture

- `jsconfig.json` — `@/*` path alias mapping to `./src/*`
- `src/data/studyData.js` — Single source of truth for Tables 1–10, CPM framework, bilingual UI strings, Archival Research Receipts, and APA 7 references
- `src/app/layout.js` — Editorial typography (`Newsreader`, `Noto Serif Bengali`, `Plus Jakarta Sans`, `Hind Siliguri`, `IBM Plex Mono`) and metadata
- `src/app/globals.css` — Tailwind CSS v4 tokens, archival paper grain, tabular numerals, and `prefers-reduced-motion` safeguards
- `src/components/HeroSimulator.jsx` — 3-State (`Public`, `Custom`, `Locked 2022`) × 3-Lens (`Stranger`, `Friend`, `Platform`) interactive smartphone visual
- `src/components/StoryNavigation.jsx` — Minimal masthead, floating Prev/Next Chapter Pill with hairline progress, and Story Map Drawer
- `src/components/DataVisuals.jsx` — 146-student aggregate dot canvas, Act II `All vs. Unlocked` + SVG 95% CI forest plot, Act III 4-zone Concentric Social Boundary SVG + CPM tabs, Act IV dark obsidian X-Ray curtain, Act V gated sensitive effects chart, and Act VI reflection checklist + radial progress ring
- `src/components/ResearchReceiptDrawer.jsx` — Keyboard-accessible (`Esc` to close) archival fact-check drawer for Tables 1–10
- `src/app/page.js` — Complete 6-Act editorial storytelling flow
