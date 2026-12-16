import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CatalogHoverIndex } from "@/components/CatalogHoverIndex";
import { CopyChecksumButton } from "@/components/CopyChecksumButton";
import { FlagshipShowcase } from "@/components/FlagshipShowcase";
import {
  EditorialMaskHeading,
  EditorialRevealRow,
  InkScrollStatement,
  ScrollPrintParallax,
  ScrollPrintShutter,
} from "@/components/ScrollPrimitives";
import { siteConfig } from "@/data/site";
import { VAULT_GHOST_DETAILS, ZENKAI_CATALOG } from "@/data/catalog";

// dark architectural home page featuring interactive stealth blueprint, hover catalog index, and zero overview screenshots
export default function HomePage() {
  return (
    <>
      <section className="relative overflow-x-clip bg-[var(--bg)] pt-10 pb-20 sm:pt-14 sm:pb-24 lg:min-h-[clamp(620px,84svh,820px)] lg:py-0">
        <div className="hidden lg:block lg:absolute lg:inset-0 lg:overflow-hidden">
          <ScrollPrintParallax
            fromY={-14}
            toY={32}
            scaleFrom={1}
            scaleTo={1.05}
            className="h-full w-full"
          >
            <div className="hero-shutter relative h-[clamp(620px,84svh,820px)] w-full">
              <Image
                src="/images/studio/dark-game-stage.webp"
                alt="Isometric dark vault corridor illuminated by amber and cyan security cones"
                fill
                priority
                sizes="100vw"
                className="object-cover object-right"
              />
            </div>
          </ScrollPrintParallax>
          <div className="hero-dark-scrim pointer-events-none absolute inset-0" aria-hidden="true" />
        </div>

        <div className="washi-overlay" aria-hidden="true" />

        <div className="page-wrap relative z-10 grid grid-cols-1 gap-12 lg:min-h-[clamp(620px,84svh,820px)] lg:grid-cols-12 lg:items-end lg:gap-10 lg:py-20">
          <div className="lg:col-span-6 lg:self-center">
            <h1 className="type-display font-bold text-[var(--ink)]">
              Zenkaimaster
              <br />
              Games &amp; mobile apps
            </h1>

            <p className="editorial-prose type-lead mt-6 max-w-[44ch] text-[var(--muted)]">
              Independent developer and publisher building offline-first Android
              games and focused software under namespace{" "}
              <code className="code-token rounded-[2px] bg-[var(--surface)] px-1.5 py-0.5 text-[0.86em] text-[var(--ink)]">
                {siteConfig.packageNamespace}
              </code>
              .
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                href="/games/vault-ghost"
                className="press-target inline-flex min-h-12 items-center rounded-[2px] bg-[var(--accent)] px-6 py-3 text-[15px] font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
              >
                Open Vault Ghost
              </Link>
              <Link
                href="/apps"
                className="editorial-link inline-flex min-h-11 items-center px-1 text-[16px] font-semibold text-[var(--ink)]"
              >
                Browse catalog ({ZENKAI_CATALOG.length})
              </Link>
            </div>

            <dl className="mt-12 grid max-w-[44ch] grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3">
              <div>
                <dt className="text-[13px] font-medium text-[var(--muted)]">Studio mark</dt>
                <dd className="jp-mark mt-1 text-[16px] font-semibold text-[var(--ink)]" lang="ja">
                  {siteConfig.studioMarkJp}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] font-medium text-[var(--muted)]">Uptodown handle</dt>
                <dd className="mt-1">
                  <code className="code-token text-[15px] font-medium text-[var(--ink)]">
                    {siteConfig.uptodownHandle}
                  </code>
                </dd>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <dt className="text-[13px] font-medium text-[var(--muted)]">Flagship build</dt>
                <dd className="mt-1 tabular-nums text-[15px] font-medium text-[var(--ink)]">
                  Vault Ghost v{VAULT_GHOST_DETAILS.versionName}
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <figure className="hero-shutter mb-6 overflow-hidden rounded-[2px] bg-[var(--surface)] lg:hidden">
              <Image
                src="/images/studio/dark-game-stage.webp"
                alt="Isometric dark vault corridor illuminated by amber and cyan security cones"
                width={1344}
                height={756}
                priority
                sizes="92vw"
                className="h-auto w-full object-cover"
              />
            </figure>

            <ScrollPrintParallax fromY={14} toY={-20}>
              <Link
                href="/games/vault-ghost"
                className="group block overflow-hidden rounded-[2px] bg-[var(--surface)]/95 p-5 transition-colors duration-200 hover:bg-[var(--surface-strong)] sm:p-6"
              >
                <div className="overflow-hidden rounded-[2px] bg-[#070A10]">
                  <Image
                    src="/images/vault-ghost/feature_graphic_1024x500.webp"
                    alt="Vault Ghost artwork featuring Nyx and armored Warden"
                    width={1024}
                    height={500}
                    priority
                    sizes="(max-width: 1024px) 92vw, 38vw"
                    className="h-auto w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                  />
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <Image
                      src="/images/vault-ghost/app_icon_512.webp"
                      alt="Vault Ghost icon"
                      width={48}
                      height={48}
                      priority
                      className="h-12 w-12 shrink-0 rounded-[6px] object-cover"
                    />
                    <div>
                      <p className="editorial-heading text-lg font-semibold text-[var(--ink)]">
                        Vault Ghost
                      </p>
                      <p className="text-[14px] text-[var(--muted)]">
                        {VAULT_GHOST_DETAILS.apkSize} / 100 stages / Offline
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[var(--accent-text)]">
                    <span>Screenshots &amp; APK</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </ScrollPrintParallax>
          </div>
        </div>
      </section>

      <section className="bg-[var(--surface)] py-20 lg:py-28">
        <div className="page-wrap">
          <EditorialRevealRow offsetY={44}>
            <FlagshipShowcase />
          </EditorialRevealRow>
        </div>
      </section>

      <section className="bg-[var(--bg)] py-20 lg:py-28">
        <div className="page-wrap">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <EditorialMaskHeading>
              <h2 className="type-head font-semibold text-[var(--ink)]">
                Studio software index
              </h2>
            </EditorialMaskHeading>
            <Link
              href="/apps"
              className="editorial-link inline-flex min-h-11 items-center text-[16px] font-semibold text-[var(--ink)]"
            >
              Filter full directory
            </Link>
          </div>

          <EditorialRevealRow delay={0.06}>
            <p className="editorial-prose mt-4 text-[16px] text-[var(--muted)]">
              Select any release or active project below to inspect specifications
              and captured device screens.
            </p>
          </EditorialRevealRow>

          <EditorialRevealRow delay={0.1} className="mt-10">
            <CatalogHoverIndex />
          </EditorialRevealRow>
        </div>
      </section>

      <section className="relative bg-[var(--surface)] py-20 lg:py-28">
        <div className="washi-overlay" aria-hidden="true" />
        <div className="page-wrap relative z-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:sticky lg:top-24 lg:col-span-6">
            <EditorialMaskHeading>
              <h2 className="type-head font-semibold text-[var(--ink)]">
                Offline-first engineering
              </h2>
            </EditorialMaskHeading>

            <InkScrollStatement className="editorial-prose mt-4 text-[18px] leading-relaxed font-medium">
              <p>
                Built for dependable mobile play and privacy clarity without
                advertising wrappers or hidden telemetry.
              </p>
            </InkScrollStatement>

            <ScrollPrintParallax fromY={-14} toY={20} className="mt-8">
              <ScrollPrintShutter className="overflow-hidden rounded-[2px] bg-[var(--bg)]">
                <Image
                  src="/images/studio/dark-mobile-craft.webp"
                  alt="Matte black Android handset, compact mobile controller grip, etched maze tiles, and crimson seal on dark slate"
                  width={1200}
                  height={675}
                  sizes="(max-width: 1024px) 92vw, 48vw"
                  className="h-auto w-full object-cover"
                />
              </ScrollPrintShutter>
            </ScrollPrintParallax>
          </div>

          <div className="flex flex-col gap-12 lg:col-span-5 lg:col-start-8 lg:pt-6">
            <EditorialRevealRow delay={0.05}>
              <h3 className="editorial-heading text-2xl font-semibold text-[var(--ink)]">
                Strict manifest restraint
              </h3>
              <p className="mt-3 text-[16px] leading-relaxed text-[var(--muted)]">
                Vault Ghost and Stack or Stop request only{" "}
                <code className="code-token text-[14px] text-[var(--ink)]">
                  android.permission.VIBRATE
                </code>{" "}
                for optional haptic feedback. No internet, storage, camera, or
                location permissions are declared in either Android manifest.
              </p>
            </EditorialRevealRow>

            <EditorialRevealRow delay={0.11}>
              <h3 className="editorial-heading text-2xl font-semibold text-[var(--ink)]">
                Zero ad networks or trackers
              </h3>
              <p className="mt-3 text-[16px] leading-relaxed text-[var(--muted)]">
                Zenkaimaster does not embed ad SDKs, cross-app behavioral
                analytics, or hidden telemetry endpoints. Games stay fast and
                predictable offline.
              </p>
            </EditorialRevealRow>

            <EditorialRevealRow delay={0.17}>
              <h3 className="editorial-heading text-2xl font-semibold text-[var(--ink)]">
                Verifiable local storage
              </h3>
              <p className="mt-3 text-[16px] leading-relaxed text-[var(--muted)]">
                Campaign stars, Armory unlocks, Daily Heist results, and
                reading shelves remain strictly on your device, with direct controls
                to clear local state at any time.
              </p>
            </EditorialRevealRow>

            <div>
              <Link
                href="/privacy"
                className="editorial-link inline-flex min-h-11 items-center text-[16px] font-semibold text-[var(--ink)]"
              >
                Read full Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--bg)] py-20 lg:py-24">
        <div className="page-wrap">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <EditorialRevealRow className="lg:col-span-4">
              <div className="mb-5 flex items-center gap-4">
                <Image
                  src="/images/studio/zenkaimaster-logo.webp"
                  alt="Zenkaimaster geometric studio emblem"
                  width={72}
                  height={72}
                  className="h-[72px] w-[72px] shrink-0 rounded-[4px] border border-[var(--border-strong)] object-cover"
                />
                <div>
                  <p className="editorial-heading text-lg font-semibold text-[var(--ink)]">
                    {siteConfig.organizationName}
                  </p>
                  <p className="text-[13px] text-[var(--muted)]">
                    Official publisher crest
                  </p>
                </div>
              </div>
              <EditorialMaskHeading>
                <h2 className="type-head font-semibold text-[var(--ink)]">
                  Publisher record
                </h2>
              </EditorialMaskHeading>
              <InkScrollStatement className="editorial-prose mt-4 text-[16px] leading-relaxed">
                <p>
                  Public authorship details matching our Uptodown Developers
                  Console profile and Android APK release signature.
                </p>
              </InkScrollStatement>
            </EditorialRevealRow>

            <EditorialRevealRow className="overflow-x-auto lg:col-span-8">
              <table className="spec-table w-full border-collapse text-left text-[15px]">
                <caption className="sr-only">
                  Zenkaimaster publisher and APK verification summary
                </caption>
                <tbody>
                  <tr>
                    <th scope="row" className="py-4 pr-6 font-semibold text-[var(--muted)]">
                      Organization
                    </th>
                    <td className="py-4 font-medium text-[var(--ink)]">
                      {siteConfig.organizationName} ({siteConfig.organizationAltName} /{" "}
                      <span className="jp-mark" lang="ja">
                        {siteConfig.studioMarkJp}
                      </span>
                      )
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-4 pr-6 font-semibold text-[var(--muted)]">
                      Uptodown handle
                    </th>
                    <td className="py-4">
                      {siteConfig.uptodownProfileUrl ? (
                        <a
                          href={siteConfig.uptodownProfileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link font-medium text-[var(--ink)]"
                        >
                          <code className="code-token">{siteConfig.uptodownHandle}</code>
                        </a>
                      ) : (
                        <code className="code-token font-medium text-[var(--ink)]">
                          {siteConfig.uptodownHandle}
                        </code>
                      )}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-4 pr-6 font-semibold text-[var(--muted)]">
                      Android namespace
                    </th>
                    <td className="py-4">
                      <code className="code-token font-medium text-[var(--ink)]">
                        {siteConfig.packageNamespace}
                      </code>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-4 pr-6 font-semibold text-[var(--muted)]">
                      Vault Ghost SHA-256
                    </th>
                    <td className="py-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <code className="code-token text-[13px] text-[var(--ink)]">
                          {VAULT_GHOST_DETAILS.sha256}
                        </code>
                        <CopyChecksumButton value={VAULT_GHOST_DETAILS.sha256} />
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-4 pr-6 font-semibold text-[var(--muted)]">
                      Support contact
                    </th>
                    <td className="py-4">
                      <Link
                        href="/support"
                        className="editorial-link font-medium text-[var(--ink)]"
                      >
                        {siteConfig.supportEmail} (Support &amp; FAQ)
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </table>
            </EditorialRevealRow>
          </div>
        </div>
      </section>
    </>
  );
}
