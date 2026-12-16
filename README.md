# Zenkaimaster Web (`全開マスター`)

Official developer and publisher website for **Zenkaimaster** (`com.zenkaimaster.*`, Uptodown developer handle `zenkaitv`), showcasing shipped Android releases, build verification metadata, offline-first privacy commitments, and direct player support.

## Routes

- `/` — Studio Home featuring the 3-app interactive showcase (**Vault Ghost**, **Stack or Stop**, **Manga / Zen Manga**), catalog hover index, offline-first engineering principles, and SHA-256 publisher verification.
- `/games/vault-ghost` — Full **Vault Ghost** dossier (`com.zenkaimaster.vaultghost`, v1.0.0) with campaign tiers, gadget breakdown, interactive stage explorer, all 6 device captures, SHA-1/SHA-256 fingerprints, and APK download.
- `/apps` — Filterable catalog directory (`All`, `Games`, `Reading`) with click-gated `<dialog>` screenshot inspection and direct APK downloads.
- `/privacy` — Privacy Policy covering `com.zenkaimaster.*` titles and minimal permission declarations (`VIBRATE` only on Vault Ghost and Stack or Stop).
- `/support` — `zod`-validated bug report and contact form alongside Android APK installation and progress FAQ.

## Publisher Configuration

Edit [`src/data/site.ts`](src/data/site.ts) to update centralized links (`domainUrl`, `supportEmail`, `uptodownProfileUrl`, `vaultGhostUptodownUrl`, `stackOrStopUptodownUrl`, `mangaUptodownUrl`) or APK download paths in one place.

## Development & Verification

```bash
npm install
npm run lint
npm run typecheck
npm run build
```

Run locally with:

```bash
npm run dev
```

## Tech Stack

Next.js App Router (TypeScript), Tailwind CSS v4, Motion (`motion/react`), Lenis, Zod, and Lucide Icons.
