# Design System — Zenkaimaster

## Visual Direction

Dark Japanese Editorial Studio tuned to match Zenkaimaster's native game and app visual aesthetic (`#0D0F13` sumi charcoal canvas, `#151820` obsidian stone surfaces, `#F2F2ED` archival off-white ink, `#A1A7B3` cool slate metadata, and `#C81E1E` / `#F87171` vermilion seal accents). Device screenshots stay scoped strictly inside game/app detail views so overview pages remain clean and uncluttered.

## Color Tokens

- **Canvas (`--bg`):** `#0D0F13` — deep sumi charcoal canvas (70–90% of surface area)
- **Surface (`--surface`):** `#151820` — elevated obsidian panel and section tone step
- **Surface Strong (`--surface-strong`):** `#1E232E` — hover and active surface step
- **Ink (`--ink`):** `#F2F2ED` — archival off-white primary ink (`> 14:1` contrast on `--bg` and `--surface`)
- **Muted Ink (`--muted`):** `#A1A7B3` — cool slate for secondary copy and labels (`7.3:1` on `--bg`, `6.6:1` on `--surface`)
- **Border (`--border-hairline` / `--border-strong`):** `rgba(242, 242, 237, 0.11)` and `rgba(242, 242, 237, 0.28)` — reserved strictly for semantic data tables and form boundaries
- **Accent (`--accent` / `--accent-text`):** `#C81E1E` solid vermilion button and seal fill (`5.5:1` with `#FFFFFF` text) and `#F87171` high-contrast red accent text/icons on dark grounds (`5.6:1` on `--surface`)

## Typography (`next/font/google` + Explicit Scale Classes)

- **Display (`--font-archivo`):** `Archivo` (weights `500`, `600`, `700`) via `.type-display` and `.type-head`, tight tracking (`-0.03em` display, `-0.025em` section heads), line-height `0.96–1.04`, capped at two lines per heading across all viewports.
- **Body (`--font-manrope`):** `Manrope` (weights `400`, `500`, `600`) — high-legibility body copy (`16–18px`, line-height `1.58`, max `64ch` measure) and tabular UI controls (`font-variant-numeric: tabular-nums`).
- **Studio Bilingual Mark (`--font-noto-jp`):** `Noto Sans JP` (weights `500`, `700`) — used strictly for the restrained studio seal mark `全開` / `全開マスター`.
- **Technical Monospace (`--font-ibm-mono`):** `IBM Plex Mono` (weights `400`, `500`) — applied strictly inside `<code>` tags for Android package IDs (`com.zenkaimaster.vaultghost`), version strings, SDK targets, and SHA-1/SHA-256 verification checksums.

## Five-Step Type Scale

- `--step-small`: `clamp(0.8125rem, 0.8rem + 0.1vw, 0.875rem)` (13–14px captions, metadata, table headers)
- `--step-body`: `clamp(1rem, 0.98rem + 0.18vw, 1.125rem)` (16–18px running prose)
- `--step-lead` (`.type-lead`): `clamp(1.1875rem, 1.08rem + 0.55vw, 1.4375rem)` (19–23px supporting leads)
- `--step-head` (`.type-head`): `clamp(2rem, 1.4rem + 2.5vw, 3.5rem)` (32–56px section headings)
- `--step-display` (`.type-display`): `clamp(2.35rem, 1.4rem + 4.1vw, 5rem)` (38–80px page `h1` titles)

## Spatial & Layout Rules

- Overview pages (`/`, `/apps` list) highlight app icons, dark promotional artwork, summaries, and verifiable package metadata without inline screenshot clutter.
- Device screenshots (`app_screenshot_1..6.png` for Vault Ghost and `app_screenshot_1..4.png` for Manga) render only when the user specifically clicks into `/games/vault-ghost` or opens an app's specification `<dialog>` on `/apps`.
- Surface separation achieved via tone steps (`#0D0F13` vs `#151820` vs `#07080B` colophon footer) and vertical rhythm (`80–112px` between sections).

## Motion Grammar

- Smooth wheel inertia via `Lenis` (`lerp: 0.1`, `lenis/dist/lenis.css`), automatically bypassed on coarse touch and `prefers-reduced-motion: reduce`.
- Top `2px` vermilion scroll progress indicator driven by `useScroll` + `useSpring`.
- Scroll-scrubbed continuous parallax (`ScrollPrintParallax`), shutter openings (`ScrollPrintShutter`), masked heading rises (`EditorialMaskHeading`), scroll-driven ink deepening (`InkScrollStatement`), and readable staggered row entrances (`EditorialRevealRow`).
- Smooth App Router transitions in `src/app/template.tsx`, plus spring-tab indicators (`bounce: 0`) and native `<dialog>` inspection modals.
