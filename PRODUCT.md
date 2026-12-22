# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Next.js App Router (TypeScript) with Tailwind CSS v4, `motion`, `lenis`, `lucide-react`, `clsx`, `tailwind-merge`, and `zod`.

## Users

1. **Uptodown & Android App Store Reviewers:** Trust and safety reviewers verifying real software authorship, package namespace ownership (`com.zenkaimaster.*`), APK signing fingerprints, permission restraint, and compliant privacy/support channels.
- **Android Players & Mobile Readers:** Visitors looking for verified release details, gameplay mechanics, screenshots, installation help, privacy assurances, and direct developer support for Vault Ghost, Stack or Stop, and Zenkaimaster releases.

## Product Purpose

Official publisher hub and software catalog for **Zenkaimaster** (`全開マスター`, Uptodown developer handle `zenkaitv`), serving as the canonical developer website linked from the Uptodown Developers Console and Android app listings.

## Positioning

Unlike template studio landing pages with fabricated metrics, Zenkaimaster publishes verifiable build truth directly: exact Android package IDs, SDK targets, APK sizes, SHA-1/SHA-256 signing fingerprints, real in-device captures, explicit permission inventories (`VIBRATE` only on Vault Ghost and Stack or Stop), and honest separation between shipped releases and in-development builds.

## Operating Context

- Linked externally as the Developer Website and Privacy Policy URL inside Uptodown Developers Console (`zenkaitv`).
- Centralizes configurable publisher URLs and support email in `src/data/site.ts` so the maintainer updates final contact addresses and live Uptodown URLs in one typed file.

## Capabilities and Constraints

- Multi-route App Router architecture: `/` (Studio Home), `/games/vault-ghost` (Vault Ghost flagship release), `/apps` (filterable catalog index), `/privacy` (Uptodown & Google Play compliant policy for `com.zenkaimaster.*`), and `/support` (`zod`-validated interactive support & bug report workflow + FAQ).
- Zero backend database required for core verification; `/support` validates input cleanly with `zod`, inline validation after blur/submit, `aria-live` status updates, and direct pre-filled `mailto:` handoff to the configured `supportEmail`.
- Released Android games (`Vault Ghost` and `Stack or Stop`) include signed APK specs, SHA-256 checksums, and Uptodown link slots; unreleased builds (`Manga`) are labeled honestly as `In Development` with zero fabricated store download links.

## Brand Commitments

- **Organization:** Zenkaimaster (`zenkai master`, optional restrained Japanese studio mark `全開マスター`).
- **Visual System:** Night ink ground `#0A0B0E`, raised band `#0E1014`, surface `#13151B`, elevated surface `#1B1E26`, ink `#F5F4EF`, muted slate `#A3A9B5`, hairline lines `rgba(245, 244, 239, 0.08)`, crimson seal accent `#C81E1E`, and dark-ground accent ink `#FF6B5E` (see `DESIGN.md`).
- **Voice:** Clear, plain-spoken engineering & game craft prose. Zero hype clichés, zero vanity counters, zero AI template ornaments.

## Evidence on Hand

- `Vault Ghost` (`com.zenkaimaster.vaultghost`, v1.0.0, `542 KB` signed release APK, `minSdk 24`, `targetSdk 35`, `VIBRATE`-only permission, SHA-1/SHA-256 checksums, `app_icon_512.png`, `feature_graphic_1024x500.png`, `app_screenshot_1.png`..`app_screenshot_6.png`).
- `Stack or Stop` (`com.zenkaimaster.stackorstop`, v1.0.1, `2.8 MB` signed release APK, `minSdk 26`, `targetSdk 37`, `VIBRATE`-only permission, SHA-1/SHA-256 checksums, `app_icon_512.png`, `feature_graphic_1024x500.png`, `app_screenshot_1.png`..`app_screenshot_8.png`).
- `Manga` / `Zen Manga` (`com.zenkaimaster.manga`, v1.0, React Native Android reader with `app_icon_512.png`, `feature_graphic_1024x500.png`, `app_screenshot_1.png`..`app_screenshot_4.png`).

## Product Principles

1. **Verifiable Authorship First:** Every release shows its real package namespace, SDK targets, permissions, and signing fingerprint where reviewers expect them.
2. **Offline-First & Minimal Permissions:** Privacy claims are backed by concrete manifest evidence (`VIBRATE`-only in Vault Ghost).
3. **Dark Editorial Stealth & Restraint:** Asymmetric editorial grid, generous negative space on deep `#0D0F13` ground, interactive schematics and game-craft visuals on overview pages, click-gated native `<dialog>` screenshots, and one deliberate vermilion seal accent.
4. **Honest Catalog Status:** Shipped software links clearly to its release page and store slot; builds in progress never pretend to be live downloads.

## Accessibility & Inclusion

- WCAG 2.2 AA contrast across dark ground (`#0D0F13`), surface (`#151820`), elevated surface (`#1E232E`), and archival ink (`#F2F2ED`) (`>= 4.5:1` for body text, `>= 3:1` for large text and focus outlines).
- Full keyboard navigation, skip-to-content link, native `<dialog>` for screenshot lightbox inspection, `aria-live` polite validation and submission feedback, `>= 44px` interactive targets, and full `prefers-reduced-motion` support.
