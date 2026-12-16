import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Download, ExternalLink, ShieldCheck } from "lucide-react";
import { CopyChecksumButton } from "@/components/CopyChecksumButton";
import { ScreenshotGallery } from "@/components/ScreenshotGallery";
import {
  EditorialMaskHeading,
  EditorialRevealRow,
  InkScrollStatement,
  ScrollPrintParallax,
  ScrollPrintShutter,
} from "@/components/ScrollPrimitives";
import { VaultGhostStageExplorer } from "@/components/VaultGhostStageExplorer";
import { siteConfig } from "@/data/site";
import { VAULT_GHOST_DETAILS, ZENKAI_CATALOG } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Vault Ghost: Android Stealth Infiltration Game",
  description:
    "Official Vault Ghost (com.zenkaimaster.vaultghost v1.0.0) product page. 100 infiltration stages, Daily Vault Heist, Endless Vault, multi-touch gadgets, 542 KB APK, 100% offline.",
};

// dedicated product dossier for flagship release vault ghost
export default function VaultGhostPage() {
  const vaultGhost = ZENKAI_CATALOG[0];

  return (
    <>
      <section className="bg-[var(--bg)] pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="page-wrap">
          <nav aria-label="Breadcrumb" className="mb-8 text-[14px] text-[var(--muted)]">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="editorial-link text-[var(--muted)] hover:text-[var(--ink)]">
                  Studio
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/apps" className="editorial-link text-[var(--muted)] hover:text-[var(--ink)]">
                  Catalog
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-[var(--ink)]">
                Vault Ghost
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-5">
                <Image
                  src="/images/vault-ghost/app_icon_512.webp"
                  alt="Vault Ghost application icon"
                  width={88}
                  height={88}
                  priority
                  className="h-[88px] w-[88px] shrink-0 rounded-[8px] object-cover"
                />
                <div>
                  <h1 className="type-display font-bold text-[var(--ink)]">
                    Vault Ghost
                  </h1>
                  <p className="mt-2 text-[16px] font-medium text-[var(--muted)]">
                    One-handed portrait stealth game for Android
                  </p>
                </div>
              </div>

              <p className="editorial-prose type-lead mt-6 text-[var(--ink)]">
                {VAULT_GHOST_DETAILS.shortDescription}
              </p>

              <p className="editorial-prose mt-4 text-[16px] leading-relaxed text-[var(--muted)]">
                {VAULT_GHOST_DETAILS.fullDescription}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={siteConfig.vaultGhostApkPath}
                  download={VAULT_GHOST_DETAILS.apkFileName}
                  className="press-target inline-flex min-h-12 items-center gap-2 rounded-[2px] bg-[var(--accent)] px-6 py-3 text-[15px] font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
                >
                  <Download size={16} aria-hidden="true" />
                  <span>Download APK ({VAULT_GHOST_DETAILS.apkSize})</span>
                </a>
                {siteConfig.vaultGhostUptodownUrl && (
                  <a
                    href={siteConfig.vaultGhostUptodownUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link inline-flex min-h-11 items-center gap-1.5 px-1 text-[15px] font-semibold text-[var(--ink)]"
                  >
                    <span>Open Uptodown listing</span>
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                )}
                <Link
                  href="/support#apk-faq"
                  className="editorial-link inline-flex min-h-11 items-center px-1 text-[15px] font-semibold text-[var(--ink)]"
                >
                  Android APK install guide
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ScrollPrintParallax fromY={-10} toY={14}>
                <figure className="hero-shutter overflow-hidden rounded-[2px] bg-[#0B0F17]">
                  <Image
                    src="/images/vault-ghost/feature_graphic_1024x500.webp"
                    alt="Vault Ghost promotional graphic featuring Nyx and armored Warden with flashlight beam"
                    width={1024}
                    height={500}
                    priority
                    sizes="(max-width: 1024px) 92vw, 48vw"
                    className="h-auto w-full object-cover"
                  />
                </figure>
              </ScrollPrintParallax>

              <dl className="mt-6 grid grid-cols-2 gap-4 bg-[var(--surface)] p-5 sm:grid-cols-3">
                <div>
                  <dt className="text-[13px] text-[var(--muted)]">Android OS</dt>
                  <dd className="mt-1 text-[15px] font-semibold text-[var(--ink)]">Android 7.0+</dd>
                </div>
                <div>
                  <dt className="text-[13px] text-[var(--muted)]">APK file size</dt>
                  <dd className="mt-1 tabular-nums text-[15px] font-semibold text-[var(--ink)]">
                    {VAULT_GHOST_DETAILS.apkSize}
                  </dd>
                </div>
                <div>
                  <dt className="text-[13px] text-[var(--muted)]">Release version</dt>
                  <dd className="mt-1">
                    <code className="code-token text-[15px] font-semibold text-[var(--ink)]">
                      v{VAULT_GHOST_DETAILS.versionName}
                    </code>
                  </dd>
                </div>
                <div>
                  <dt className="text-[13px] text-[var(--muted)]">Network mode</dt>
                  <dd className="mt-1 text-[15px] font-semibold text-[var(--ink)]">100% Offline</dd>
                </div>
                <div>
                  <dt className="text-[13px] text-[var(--muted)]">Monetization</dt>
                  <dd className="mt-1 text-[15px] font-semibold text-[var(--ink)]">
                    Zero Ads / Free
                  </dd>
                </div>
                <div>
                  <dt className="text-[13px] text-[var(--muted)]">Permissions</dt>
                  <dd className="mt-1">
                    <code className="code-token text-[14px] font-semibold text-[var(--ink)]">
                      VIBRATE
                    </code>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--surface)] py-20 lg:py-24">
        <div className="page-wrap">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <EditorialMaskHeading>
              <h2 className="type-head font-semibold text-[var(--ink)]">
                Device screenshots
              </h2>
            </EditorialMaskHeading>
            <p className="text-[15px] text-[var(--muted)]">
              Six 1240 x 2772 captures recorded directly from v{VAULT_GHOST_DETAILS.versionName}.
            </p>
          </div>

          <div className="mt-10">
            <ScreenshotGallery appName={vaultGhost.name} screenshots={vaultGhost.screenshots} />
          </div>
        </div>
      </section>

      <section className="bg-[var(--bg)] py-20 lg:py-28">
        <div className="page-wrap grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <EditorialMaskHeading>
              <h2 className="type-head font-semibold text-[var(--ink)]">
                Modes &amp; systems
              </h2>
            </EditorialMaskHeading>

            <InkScrollStatement className="editorial-prose mt-4 text-[16px] leading-relaxed">
              <p>
                Built for one-handed portrait play using either the proportional Thumb
                Steer Pad (drag gently to creep past broken glass and puddles) or
                Tap-to-Glide automatic wall pathfinding.
              </p>
            </InkScrollStatement>

            <EditorialRevealRow delay={0.08}>
              <h3 className="editorial-heading mt-8 text-xl font-semibold text-[var(--ink)]">
                Core game modes &amp; milestones
              </h3>
              <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-[var(--ink)]">
                {VAULT_GHOST_DETAILS.milestones.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-text)]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h3 className="editorial-heading mt-8 text-xl font-semibold text-[var(--ink)]">
                Adaptive Support Drops
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">
                When time runs short or stages take multiple retries, optional
                tactical pickups appear:{" "}
                {VAULT_GHOST_DETAILS.supportDrops.join(", ")}.
              </p>
            </EditorialRevealRow>
          </div>

          <div className="lg:col-span-7">
            <EditorialRevealRow>
              <VaultGhostStageExplorer />
            </EditorialRevealRow>

            <EditorialRevealRow delay={0.08}>
              <div className="mt-8 bg-[var(--surface)] p-6 sm:p-8">
                <h3 className="editorial-heading text-xl font-semibold text-[var(--ink)]">
                  Visual Field Manual topics
                </h3>
                <p className="mt-2 text-[15px] text-[var(--muted)]">
                  Nine animated in-game diagram cards explain every mechanic offline.
                </p>
                <ol className="mt-6 grid grid-cols-1 gap-x-8 gap-y-3.5 text-[15px] text-[var(--ink)] sm:grid-cols-2">
                  {VAULT_GHOST_DETAILS.fieldManualTopics.map((topic, idx) => (
                    <li key={topic} className="flex items-start gap-3 leading-snug">
                      <span className="tabular-nums text-[13px] font-semibold text-[var(--accent-text)]">
                        {idx + 1}.
                      </span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </EditorialRevealRow>
          </div>
        </div>
      </section>

      <section className="bg-[var(--surface)] py-20 lg:py-24">
        <div className="page-wrap grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-[15px] font-semibold text-[var(--ink)]">
              <ShieldCheck size={18} className="text-[var(--accent-text)]" aria-hidden="true" />
              <span>Signed Release Verification</span>
            </div>
            <EditorialMaskHeading className="mt-3">
              <h2 className="type-head font-semibold text-[var(--ink)]">
                APK &amp; SHA-256 record
              </h2>
            </EditorialMaskHeading>
            <p className="editorial-prose mt-4 text-[16px] leading-relaxed text-[var(--muted)]">
              Verify downloaded APK builds against the Zenkaimaster release
              keystore fingerprints below before installation.
            </p>
            <div className="mt-6">
              <Link
                href="/privacy"
                className="editorial-link inline-flex min-h-11 items-center text-[15px] font-semibold text-[var(--ink)]"
              >
                Inspect Vault Ghost privacy details
              </Link>
            </div>
          </div>

          <ScrollPrintShutter className="overflow-x-auto bg-[var(--bg)] p-6 sm:p-8 lg:col-span-7">
            <table className="spec-table w-full border-collapse text-left text-[15px]">
              <caption className="sr-only">
                Vault Ghost Android package and cryptographic signing specification
              </caption>
              <tbody>
                <tr>
                  <th scope="row" className="py-3.5 pr-6 font-semibold text-[var(--muted)]">
                    Package Name
                  </th>
                  <td className="py-3.5">
                    <code className="code-token text-[14px] text-[var(--ink)]">
                      {VAULT_GHOST_DETAILS.packageId}
                    </code>
                  </td>
                </tr>
                <tr>
                  <th scope="row" className="py-3.5 pr-6 font-semibold text-[var(--muted)]">
                    Release Artifact
                  </th>
                  <td className="py-3.5">
                    <code className="code-token text-[14px] text-[var(--ink)]">
                      {VAULT_GHOST_DETAILS.apkFileName} ({VAULT_GHOST_DETAILS.apkSize})
                    </code>
                  </td>
                </tr>
                <tr>
                  <th scope="row" className="py-3.5 pr-6 font-semibold text-[var(--muted)]">
                    SDK Range
                  </th>
                  <td className="py-3.5">
                    <code className="code-token text-[14px] text-[var(--ink)]">
                      minSdk {VAULT_GHOST_DETAILS.minSdk} / targetSdk{" "}
                      {VAULT_GHOST_DETAILS.targetSdk}
                    </code>
                  </td>
                </tr>
                <tr>
                  <th scope="row" className="py-3.5 pr-6 font-semibold text-[var(--muted)]">
                    Certificate Owner
                  </th>
                  <td className="py-3.5">
                    <code className="code-token text-[13px] text-[var(--ink)]">
                      {VAULT_GHOST_DETAILS.keystoreOwner}
                    </code>
                  </td>
                </tr>
                <tr>
                  <th scope="row" className="py-3.5 pr-6 font-semibold text-[var(--muted)]">
                    SHA-1
                  </th>
                  <td className="py-3.5">
                    <code className="code-token text-[13px] text-[var(--ink)]">
                      {VAULT_GHOST_DETAILS.sha1}
                    </code>
                  </td>
                </tr>
                <tr>
                  <th scope="row" className="py-3.5 pr-6 font-semibold text-[var(--muted)]">
                    SHA-256
                  </th>
                  <td className="py-3.5">
                    <div className="flex flex-wrap items-center gap-3">
                      <code className="code-token text-[13px] text-[var(--ink)]">
                        {VAULT_GHOST_DETAILS.sha256}
                      </code>
                      <CopyChecksumButton value={VAULT_GHOST_DETAILS.sha256} />
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </ScrollPrintShutter>
        </div>
      </section>
    </>
  );
}
