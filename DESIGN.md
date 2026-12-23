# Design System — Zenkaimaster

## Visual Direction

A game studio site, not a SaaS page. The site continues straight out of the crimson ink-drop intro onto a night-ink ground, then lets each release take over the screen in its own colour world. Big condensed poster type, real key art and real device captures do the work; chrome stays minimal (hairline rules, plain text links, pill buttons). No badge pills, glow blobs, bento cards or repeated "label + heading + lead" blocks.

## Colour

- **Ground:** `--bg #0A0B0E`, `--bg-raised #0E1014`, `--surface #13151B`, `--footer #060709`
- **Ink:** `--ink #F5F4EF`, `--muted #A3A9B5` (secondary copy), `--faint #6E7480` (index numbers and labels only)
- **Lines:** `--line rgba(245,244,239,0.10)`, `--line-strong 0.20`
- **Accent:** `--accent #C81E1E` (crest seal, primary button, active nav mark), `--accent-text #FF6B5E`
- **Release worlds** (`APP_WORLDS` in `src/components/ui.tsx`, sampled from each app's own key art):
  - Vault Ghost: ground `#07111C`, accent `#E0A15E` (warden flashlight amber)
  - Stack or Stop: ground `#0B1238`, accent `#68D6FA` (midnight sky)
  - Manga: ground `#140B2E`, accent `#D29BE3` (ink violet)
  - Frostpine Plow: ground `#0B1422`, accent `#F4B23C` (plow amber), from its icon and boot screen

## Type

- **Poster (`.type-poster`):** Bricolage Grotesque at `font-stretch: 75%`, weight 800, uppercase, line-height 0.84. Used for page titles, hero verbs, game names, marquees and story steps. Sizes are `clamp()`ed against both `vw` and `vh` so heroes fit short laptop screens.
- **Headings (`.type-head`, `.type-h3`):** Bricolage Grotesque 600, sentence case, for quieter sections (publisher details, downloads, privacy sections).
- **Body:** Geist 16–17px. **Mono:** Geist Mono via `.code-token` for package IDs, versions and fingerprints; `.index-label` for small `01`-style indexes.
- **Studio mark:** Noto Sans JP for `全開マスター` and the outlined `全開` hero watermark.
- `.text-outline` gives the stroked, hollow version of poster type for inactive or alternating words.

## Motion (`src/components/Kinetic.tsx`, `ScrollPrimitives.tsx`)

- **Intro:** unchanged. `IntroReveal` and `SplitText trigger="intro"` hold hero content until the curtain lifts.
- **Route curtain (`template.tsx`):** a dark panel with the crest and a vermilion edge lifts off every newly entered page.
- **SplitText:** masked word-by-word rise for poster headings, on view or after the intro.
- **HeroVerbs:** SNEAK / STACK / READ. Hover or auto-cycle swaps the phone capture (clip reveal), the background world colour and the caption; the phone tilts toward the cursor and the art drifts against it.
- **VelocityMarquee:** ticker that speeds up with scroll velocity and reverses with scroll direction.
- **ScrollWords:** paragraph that inks in word by word as it scrolls, with inline app icons.
- **GameChapters:** full-screen panels that pin (`stack:` variant, ≥1024px wide and ≥720px tall); each is scaled to 0.9, rounded and dimmed as the next slides over it. Art and phones parallax at different speeds.
- **PhoneStory:** copy blocks scroll past a pinned phone whose screen follows the block in view; tap to zoom.
- **TypedCode:** manifest excerpt types itself out once in view.
- **Micro-interactions:** `RollLabel` (text rolls up on hover), `.link-draw` (underline draws in), `Magnetic` buttons, header that tucks away on scroll down.
- **Hover language:** the system cursor is left alone everywhere; only media tagged `data-cursor="Explore|Play|Zoom"` swaps it for a labelled ink bubble (`StudioCursor`). Catalog rows and download cards flood with the release's accent colour from the bottom and flip their text to ink-black; the catalog's trailing art preview tilts with pointer velocity and flips sides near the right edge. The header's Games menu previews each release's art in its own colour world.
- Reduced motion: markup never branches on the preference (no hydration mismatch); `MotionConfig reducedMotion="user"` drops transforms, sticky stacking keeps working without the scale, marquees and auto-cycling stop, the route curtain is hidden.

## Release pages and downloads

- Every release has a page: Vault Ghost keeps its hand-built `/games/vault-ghost`; the rest render `ReleasePage` from catalog and world data at `/games/[slug]` (games) and `/apps/[slug]` (readers).
- Each page closes with `DownloadOptions` (the APK hosted in `public/downloads` and the Uptodown listing) and `ReleaseDetails`. Fingerprints are labelled precisely: "Signing certificate SHA-256" is the certificate inside the APK (what `apksigner` prints, identical on Uptodown), "APK file SHA-256" is the hash of the hosted file.
- Uptodown listings and the developer profile live in `src/data/site.ts`. Zen Manga (70 MB) is Uptodown-only to keep large binaries out of the repository.

## Playable builds and release art

- `public/play/vault-ghost/` is the game's `android/assets` folder (the same files packed into the APK) plus one small script that keeps arrow keys and Space from scrolling the host page.
- `public/play/stack-or-stop/` is the project's Vite `dist/` with root-relative `/assets/` paths rewritten to `./assets/` so it runs from a subfolder.
- `PlayableGame` shows a capture as a poster inside a phone frame and only creates the iframe when the visitor presses Play; a Full screen link opens the build directly for phones.
- Frostpine Plow has no store captures yet: its banner (`images/frostpine-plow/feature_graphic.svg`) is assembled from the shapes of its own app icon, and its chapter adds `Snowfall`. To show real screens, add them to its `screenshots` in `src/data/catalog.ts`.
- When Frostpine Plow goes live, set `frostpinePlowUptodownUrl` in `src/data/site.ts` and change its status to `Released`.

## Layout

- `page-wrap`: max 1600px, `clamp(20px, 4vw, 64px)` margins, 12-column grids.
- Sections are separated by space and hairline rules, not boxes. Data (specs, fingerprints, permissions) sits in plain definition lists with rules between rows.
- Header is fixed and transparent over heroes; page headers add `var(--header-h)` top padding.
- Footer (giant fading wordmark, link groups, replay-intro control) is shared across all routes.
