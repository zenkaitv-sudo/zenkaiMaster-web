Build a complete, production-grade website for the **Zenkaimaster** organization using Next.js (App Router, TypeScript) and Tailwind CSS. This website will serve as the official developer & publisher URL linked on the **Uptodown Developers Console** (and mobile app stores), showcasing Zenkaimaster's games and apps, proof of authorship, privacy policy, and support contact.

### 1. Organization Identity & Catalog (Use Real Project Data)
- **Organization Name:** Zenkaimaster (also referenced as `zenkai master`, Uptodown developer handle `zenkaitv`, Android package namespace `com.zenkaimaster.*`)
- **Primary Purpose of Website:** Official studio showcase and Uptodown publisher verification hub demonstrating real software authorship, app/game documentation, offline-first privacy standards, and direct user support.
- **Releases to Showcase (inspect the actual project folders below before writing copy so all features, package IDs, and versions are 100% accurate):**
  1. **Vault Ghost** *(Flagship Game — `com.zenkaimaster.vaultghost`, v1.0.0)*: Inspect `/Users/himangshukamila/Off Work/Game/store_assets/uptodown_listing.txt` and `/Users/himangshukamila/Off Work/Game/android/AndroidManifest.xml`. It is a one-handed portrait Android stealth & hide-and-seek game featuring 100 infiltration stages across 4 difficulty tiers, milestone Blackout Heists and Chief Warden Bosses, Daily Vault Heist, Endless Vault mode, multi-touch tactical gadgets (Back-Stun, Decoy Ping, Smoke Bomb), visual Field Manual, 5 unlockable Nyx suits, 100% offline play, zero ads, and `VIBRATE`-only permissions (`minSdk 24`, `targetSdk 35`).
     - **Real Store Assets to Copy & Render via `next/image`:** Copy `app_icon_512.png`, `feature_graphic_1024x500.png`, and `app_screenshot_1.png` through `app_screenshot_6.png` from `/Users/himangshukamila/Off Work/Game/store_assets/` into `public/images/vault-ghost/`.
  2. **Manga** *(`com.zenkaimaster.manga`)*: Inspect `/Users/himangshukamila/Off Work/Manga/app.json`, `android/app/build.gradle`, and `App.jsx` (read non-secret UI/app metadata only—never read `.env` or keys) to accurately describe Zenkaimaster's dedicated Android manga reading application.
  3. **Zenkaimaster Mobile Apps & Tools**: Briefly inspect non-secret `app.json` / `strings.xml` / `package.json` metadata in `/Users/himangshukamila/Off Work/SafeDial`, `/Users/himangshukamila/Off Work/SplitKaro`, and `/Users/himangshukamila/Off Work/QuickScan` and include an organized catalog section of Zenkaimaster's mobile utilities alongside games (mark unreleased/in-development builds honestly as "In Development" rather than fabricating live store links).
- **Centralized Publisher Config (`src/data/site.ts`):** Put `supportEmail`, `uptodownProfileUrl`, `vaultGhostUptodownUrl`, and `domainUrl` in a single typed config file so the owner can drop in their final email and Uptodown URLs in one place without touching page components.

### 2. Multi-Page Architecture (Required Routes)
Build clean, semantic routes with shared header/footer navigation and smooth client routing:
1. `/` (**Studio Home**): Opening hero featuring Zenkaimaster's identity + flagship spotlight on **Vault Ghost**, clean catalog grid of Games & Mobile Apps (`Vault Ghost`, `Manga`, and Zenkaimaster utilities), an "Offline-First Engineering & Publisher Principles" section, and Uptodown verification summary (`com.zenkaimaster.*`).
2. `/games/vault-ghost` (**Vault Ghost Game Page**): Dedicated product page displaying the real `app_icon_512.png`, `feature_graphic_1024x500.png`, interactive screenshot gallery of all 6 real `1240x2772` device captures (`app_screenshot_1..6.png`), clear breakdown of Campaign / Daily / Endless modes, tactical gadgets, technical specs (`Android 7.0+`, `542 KB`, `v1.0.0`, `100% Offline`, `Zero Ads`), SHA-256 verification badge, and Uptodown download button slot.
3. `/apps` (**Catalog Index**): Clean filterable directory (`All`, `Games`, `Reading`, `Utilities`) listing every Zenkaimaster project with package ID, platform, status (`Released` / `In Development`), and detail modal or link.
4. `/privacy` (**Privacy Policy**): Clear, human-readable, Uptodown- and Google Play-compliant privacy policy explicitly covering `com.zenkaimaster.*` apps (zero ad SDKs, zero behavioral tracking, local-only save storage, minimal device permissions like `VIBRATE` on Vault Ghost, and contact instructions for data/support questions).
5. `/support` (**Support & Contact**): Accessible interactive support & bug-report form (`zod`-validated with clear inline feedback and `aria-live` status), quick FAQ covering APK installation on Android, save progress, and feedback contact.

### 3. Visual Direction: Clean Japanese Editorial Studio
Avoid generic dark-mode gamer templates and avoid AI landing-page defaults:
- **Color System (High-Contrast Paper & Ink):**
  - Primary canvas: `#F7F7F4` (cool archival paper white — NOT warm cream `#F4F1EA`)
  - Secondary surface: `#ECECE7` (matte stone tint)
  - Primary ink: `#111317` (deep sumi ink)
  - Secondary ink: `#4F545E` (muted slate)
  - Hairline borders: `rgba(17, 19, 23, 0.12)`
  - Single intentional accent: `#C81E1E` (traditional vermilion seal red) OR `#1D4ED8` (deep indigo ink) — never terracotta `#D97757`, never purple gradients, never neon acid-green.
- **Typography (`next/font/google`):**
  - Pair a sharp editorial display sans or grotesk (e.g., `Syne` or `Plus Jakarta Sans` + subtle `Noto Sans JP` bilingual studio mark `全開マスター` / `Zenkaimaster` only if clean and restrained) with crisp high-legibility body typography (`Plus Jakarta Sans` or `DM Sans`) and `IBM Plex Mono` strictly for package IDs (`com.zenkaimaster.vaultghost`), version numbers, and SHA-256 checksums.
- **Layout:** Asymmetric editorial grid, crisp borderless or sharp 2px/4px radius framing, generous whitespace, device screenshots cleanly framed (never floating awkwardly with heavy drop-shadow clouds), and zero generic icon-in-a-colored-square SaaS cards.

### 4. Project & Package Setup
- If this directory is not initialized as a Next.js project yet, scaffold Next.js App Router + TypeScript + Tailwind CSS + ESLint (or output the exact `npx create-next-app` and `npm install` commands if running package installs is restricted):
  - Core: `next`, `react`, `react-dom`, `typescript`, `tailwindcss`
  - Supporting: `lucide-react`, `motion`, `lenis`, `clsx`, `tailwind-merge`, `zod`

### 5. Mandatory Installed Skills Workflow (Follow In Order)
Read and execute these installed skills before and during implementation:
1. `modern-web-guidance` (`/Users/himangshukamila/.gemini/config/plugins/modern-web-guidance-plugin/skills/modern-web-guidance/SKILL.md`): Read first for modern Next.js, HTML, CSS, and DOM standards.
2. `design-taste-frontend` (`/Users/himangshukamila/.gemini/config/skills/taste-skill/SKILL.md`): Run `scripts/draw.mjs` for direction research, write section claims with real proof, and enforce the anti-slop rules.
3. `frontend-design` (`/Users/himangshukamila/.gemini/config/skills/frontend-design/SKILL.md`) and `impeccable` (`/Users/himangshukamila/.gemini/config/skills/impeccable/SKILL.md`): Author `PRODUCT.md` and `DESIGN.md` tokens first and read `impeccable/reference/craft-floor.md` before writing UI.
4. `ui-ux-pro-max` (`/Users/himangshukamila/.gemini/config/skills/ui-ux-pro-max/SKILL.md`): Run `--design-system` for WCAG AA contrast, touch targets, and Tailwind/Next.js guidance.

### 6. Custom Visuals & Backgrounds with Gemini Nano Banana (`image-generator`)
Use the `image-generator` subagent (powered by Gemini Nano Banana) to create cohesive **light archival paper & ink** studio artwork saved into `public/images/studio/` (do NOT use glossy sci-fi AI art, stock placeholders, or dark neon backgrounds):
1. **`public/images/studio/hero-atelier.png`:** Minimalist sunlit Japanese architectural studio desk with matte architectural paper, dark ink pens, clean grid notebook, subtle soft daylight shadows, and generous bright `#F7F7F4`-compatible negative space on the left half for crisp black `#111317` headline typography.
2. **`public/images/studio/studio-craft.png`:** Editorial overhead flatlay of tactile design sketches, mobile game wireframes, and matte stationery on cool stone (`#ECECE7`), clean daylight lighting, zero gibberish text.
3. **`public/images/studio/washi-grain.png`:** Ultra-subtle, nearly monochrome fine archival paper texture used lightly (`opacity: 0.04`) on section backgrounds for print tactility.
- Visually inspect every Nano Banana image before embedding it; regenerate if any image has distorted text, AI gloss, or busy clutter behind text.

### 7. Anti-AI-Slop & Code Quality Guardrails
- **NO** centered 3-line hero over a gradient with dual pill buttons and invented vanity stats ("100K+ Downloads", "99.9% Satisfaction").
- **NO** tracked-out ALL-CAPS eyebrow labels above every heading, no `WORD — fragment` dashes, no middle-dot `A · B · C` strings, no `→` arrows stuffed into links, and no accenting one random italic/colored word in every heading.
- **NO** repetitive scroll fade-up animations on every card; use one calm initial entrance and purposeful `motion` state transitions (`prefers-reduced-motion` respected).
- **SSR & Hydration Safe:** Never initialize `useState` with `new Date()`, `Math.random()`, `localStorage`, or `window`. Keep components modular, accessible (keyboard focus rings, semantic `<header>`, `<nav>`, `<main>`, `<footer>`, alt text), and strictly grounded in real facts.

### 8. Build & Real-Browser Visual Audit (Mandatory Before Finishing)
1. Run `npm run lint` and `npm run build` with zero errors.
2. Inspect the running site across **mobile (`390px`)**, **tablet (`768px`)**, and **desktop (`1440px`)** using `taste-skill/scripts/inspect.mjs` and `webapp-testing` (`/Users/himangshukamila/.gemini/config/skills/webapp-testing/SKILL.md`) to capture real screenshots of `/`, `/games/vault-ghost`, `/apps`, `/privacy`, and `/support`.
3. Run `impeccable` (`critique`, `audit`, `polish`) and `better-interface` (`/Users/himangshukamila/.gemini/config/skills/better-interface/SKILL.md`) against those screenshots and fix every typography, layout, contrast, or responsive defect before finalizing.