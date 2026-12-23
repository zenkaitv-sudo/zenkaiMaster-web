import Image from "next/image";
import Link from "next/link";
import { CopyChecksumButton } from "@/components/CopyChecksumButton";
import { FlagshipShowcase } from "@/components/FlagshipShowcase";
import { GameChapters } from "@/components/GameChapters";
import { HeroVerbs } from "@/components/HeroVerbs";
import {
  Magnetic,
  ScrollWords,
  SplitText,
  TypedCode,
  VelocityMarquee,
  type CodeSegment,
  type ScrollWordToken,
} from "@/components/Kinetic";
import { EditorialRevealRow, ScrollPrintParallax } from "@/components/ScrollPrimitives";
import { RollLabel } from "@/components/ui";
import { siteConfig } from "@/data/site";
import { VAULT_GHOST_DETAILS, ZENKAI_CATALOG } from "@/data/catalog";

const RELEASED = ZENKAI_CATALOG.filter((app) => app.status === "Released");

const inlineIcon = (src: string, key: string) => ({
  key,
  node: (
    <Image
      src={src}
      alt=""
      width={96}
      height={96}
      className="inline-block h-[0.82em] w-[0.82em] rounded-[0.2em] align-[-0.08em]"
    />
  ),
});

const STUDIO_WORDS: readonly ScrollWordToken[] = [
  `${siteConfig.organizationName} is an independent studio from ${siteConfig.locationLabel}. We make Android games`,
  inlineIcon("/images/vault-ghost/app_icon_512.webp", "vg-icon"),
  inlineIcon("/images/stack-or-stop/app_icon_512.webp", "sos-icon"),
  inlineIcon("/images/frostpine-plow/app_icon_512.webp", "frostpine-icon"),
  "that run fully offline, never show an ad, and keep your saves on your phone. For reading, there is Zen Manga",
  inlineIcon("/images/manga/app_icon_512.webp", "manga-icon"),
  "too. All four are out now on Uptodown.",
];

const attr = (name: string, value: string, indent: string, close = ""): readonly CodeSegment[] => [
  { text: `${indent}${name}`, tone: "attr" },
  { text: "=" },
  { text: `"${value}"`, tone: "value" },
  ...(close ? [{ text: close, tone: "tag" as const }] : []),
];

// verbatim lines from the shipped Vault Ghost AndroidManifest.xml, cut after allowBackup
const MANIFEST_LINES: readonly (readonly CodeSegment[])[] = [
  [
    { text: "<manifest ", tone: "tag" },
    ...attr("xmlns:android", "http://schemas.android.com/apk/res/android", ""),
  ],
  attr("package", "com.zenkaimaster.vaultghost", "    "),
  attr("android:versionCode", "1", "    "),
  attr("android:versionName", "1.0.0", "    ", ">"),
  [{ text: "" }],
  [{ text: "    <uses-sdk", tone: "tag" }],
  attr("android:minSdkVersion", "24", "        "),
  attr("android:targetSdkVersion", "35", "        ", " />"),
  [{ text: "" }],
  [
    { text: "    <uses-permission ", tone: "tag" },
    ...attr("android:name", "android.permission.VIBRATE", "", " />"),
  ],
  [{ text: "" }],
  [{ text: "    <application", tone: "tag" }],
  attr("android:allowBackup", "false", "        "),
  [{ text: "        ...", tone: "comment" }],
];

const NEVER_LIST = [
  "No ad SDKs, attribution trackers or analytics",
  "No account, sign-in or email capture",
  "Saves stay in private storage on your phone",
] as const;

const MARQUEE_ITEMS = [
  { label: "Vault Ghost", outline: false },
  { label: "Stack or Stop", outline: true },
  { label: "Zen Manga", outline: false },
  { label: "Frostpine Plow", outline: true },
] as const;

// studio home: verb hero, release ticker, inked studio note, stacked game chapters, live previews, manifest proof
export default function HomePage() {
  return (
    <>
      <HeroVerbs />

      <section aria-label="Releases" className="border-y border-[var(--line)] py-5 sm:py-7">
        <VelocityMarquee baseVelocity={-2.2}>
          {MARQUEE_ITEMS.map((item) => (
            <span key={item.label} className="flex items-center">
              <span
                className={
                  item.outline
                    ? "type-poster text-outline px-[2.5vw] text-[clamp(3rem,8vw,7rem)]"
                    : "type-poster px-[2.5vw] text-[clamp(3rem,8vw,7rem)] text-[var(--ink)]"
                }
              >
                {item.label}
              </span>
              <span lang="ja" className="jp-mark text-[clamp(1.25rem,2.6vw,2.25rem)] font-bold text-[var(--accent)]">
                全開
              </span>
            </span>
          ))}
        </VelocityMarquee>
      </section>

      <section id="studio" aria-label="About the studio" className="py-[clamp(6rem,14vw,12rem)]">
        <div className="page-wrap grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="flex items-center gap-3 self-start lg:col-span-2 lg:flex-col lg:items-start">
            <Image
              src="/images/studio/zenkaimaster-logo.webp"
              alt="Zenkaimaster studio crest"
              width={56}
              height={56}
              className="h-14 w-14 rounded-xl"
            />
            <p className="text-[13px] leading-snug text-[var(--muted)]">
              {siteConfig.organizationName}
              <br />
              <span className="jp-mark" lang="ja">
                {siteConfig.studioMarkJp}
              </span>
            </p>
          </div>
          <div className="lg:col-span-10">
            <ScrollWords
              tokens={STUDIO_WORDS}
              className="editorial-heading text-[clamp(1.9rem,4.4vw,4.5rem)] leading-[1.06] font-medium tracking-[-0.03em] text-[var(--ink)]"
            />
            <div className="mt-12 flex flex-wrap gap-x-10 gap-y-4 text-[15px]">
              <Link href="#games" className="link-draw inline-flex min-h-11 items-center text-[var(--ink)]">
                See the games
              </Link>
              <Link href="/privacy" className="link-draw inline-flex min-h-11 items-center text-[var(--ink)]">
                How we handle privacy
              </Link>
            </div>
          </div>
        </div>
        <div className="page-wrap mt-20 lg:mt-28">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[1.5rem] ring-1 ring-[rgba(255,255,255,0.06)] sm:aspect-[21/9]">
            <ScrollPrintParallax
              fromY={-50}
              toY={50}
              className="absolute inset-0"
              innerClassName="absolute inset-x-0 -top-[12%] h-[124%]"
            >
              <Image
                src="/images/studio/studio-banner.webp"
                alt="Zenkaimaster studio artwork"
                fill
                sizes="(max-width: 1600px) 92vw, 1470px"
                className="object-cover"
              />
            </ScrollPrintParallax>
          </div>
        </div>
      </section>

      <GameChapters />

      <section aria-labelledby="previews-title" className="py-[clamp(6rem,12vw,10rem)]">
        <div className="page-wrap">
          <div className="mb-14 flex flex-col gap-6 lg:mb-20 lg:flex-row lg:items-end lg:justify-between">
            <SplitText
              as="h2"
              id="previews-title"
              text={"Try before\nyou install"}
              className="type-poster text-[clamp(3.5rem,9vw,8.5rem)] text-[var(--ink)]"
            />
            <p className="max-w-[36ch] text-[16px] leading-relaxed text-[var(--muted)]">
              Vault Ghost and Stack or Stop are the real games, the same builds as the
              APKs, running right here in your browser. No download, no sign-up.
            </p>
          </div>
          <FlagshipShowcase />
        </div>
      </section>

      <section aria-labelledby="manifest-title" className="relative overflow-hidden bg-[var(--bg-raised)] py-[clamp(6rem,12vw,10rem)]">
        <div className="page-wrap grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SplitText
              as="h2"
              id="manifest-title"
              text={"One\npermission."}
              className="type-poster text-[clamp(3.5rem,8vw,7.5rem)] text-[var(--ink)]"
            />
            <p className="type-lead mt-8 max-w-[38ch] text-[var(--muted)]">
              Vault Ghost and Stack or Stop declare a single Android permission,
              <span className="text-[var(--ink)]"> VIBRATE</span>, for optional haptics.
              Without internet access, neither game can send anything anywhere.
            </p>
            <ul className="mt-10 border-t border-[var(--line)]">
              {NEVER_LIST.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-baseline gap-5 border-b border-[var(--line)] py-4 text-[16px] text-[var(--ink)]"
                >
                  <span className="index-label">0{idx + 1}</span>
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/privacy"
              className="link-draw mt-8 inline-flex min-h-11 items-center text-[15px] font-medium text-[var(--ink)]"
            >
              Read the full privacy policy
            </Link>
          </div>

          <EditorialRevealRow className="lg:col-span-7">
            <figure className="code-window overflow-hidden">
              <div className="flex items-center justify-between border-b border-[var(--line)] px-5 py-3 text-[12px] text-[var(--muted)]">
                <span className="text-[var(--ink)]">AndroidManifest.xml</span>
                <span>{VAULT_GHOST_DETAILS.packageId}</span>
              </div>
              <TypedCode lines={MANIFEST_LINES} speed={120} className="px-3 py-5 sm:px-5" />
              <figcaption className="border-t border-[var(--line)] px-5 py-3 font-sans text-[12px] text-[var(--faint)]">
                The first lines of the shipped Vault Ghost manifest, unedited. Nothing else
                asks for a permission.
              </figcaption>
            </figure>
          </EditorialRevealRow>
        </div>
      </section>

      <section aria-labelledby="publisher-title" className="py-[clamp(6rem,12vw,10rem)]">
        <div className="page-wrap grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="publisher-title" className="type-head text-[var(--ink)]">
              Publisher details
            </h2>
            <p className="mt-5 max-w-[34ch] text-[16px] leading-relaxed text-[var(--muted)]">
              Who makes these apps, and the signing certificate each one ships with. The copy
              here and the copy on Uptodown are signed with the same certificate.
            </p>
          </div>
          <dl className="border-t border-[var(--line)] lg:col-span-8">
            <div className="grid grid-cols-1 gap-1 border-b border-[var(--line)] py-5 sm:grid-cols-3 sm:gap-6">
              <dt className="text-[14px] text-[var(--muted)]">Organisation</dt>
              <dd className="text-[16px] text-[var(--ink)] sm:col-span-2">
                {siteConfig.organizationName} ({siteConfig.organizationAltName},{" "}
                <span className="jp-mark" lang="ja">
                  {siteConfig.studioMarkJp}
                </span>
                )
              </dd>
            </div>
            <div className="grid grid-cols-1 gap-1 border-b border-[var(--line)] py-5 sm:grid-cols-3 sm:gap-6">
              <dt className="text-[14px] text-[var(--muted)]">Uptodown developer</dt>
              <dd className="text-[16px] text-[var(--ink)] sm:col-span-2">
                {siteConfig.uptodownProfileUrl ? (
                  <a
                    href={siteConfig.uptodownProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link"
                  >
                    {siteConfig.uptodownDisplayName}
                  </a>
                ) : (
                  siteConfig.uptodownDisplayName
                )}{" "}
                <span className="text-[var(--muted)]">
                  (<code className="code-token">{siteConfig.uptodownHandle}</code>)
                </span>
              </dd>
            </div>
            <div className="grid grid-cols-1 gap-1 border-b border-[var(--line)] py-5 sm:grid-cols-3 sm:gap-6">
              <dt className="text-[14px] text-[var(--muted)]">Package names</dt>
              <dd className="text-[16px] text-[var(--ink)] sm:col-span-2">
                <code className="code-token">{siteConfig.packageNamespace}</code>
                <span className="text-[var(--muted)]"> and </span>
                <code className="code-token">com.frostpine.plow</code>
              </dd>
            </div>
            {RELEASED.filter((app) => app.certSha256).map((app) => (
              <div
                key={app.id}
                className="grid grid-cols-1 gap-1 border-b border-[var(--line)] py-5 sm:grid-cols-3 sm:gap-6"
              >
                <dt className="text-[14px] text-[var(--muted)]">
                  <Link href={app.detailRoute ?? "/apps"} className="link-draw text-[var(--ink)]">
                    {app.name}
                  </Link>
                  <span className="mt-0.5 block text-[12px]">Signing certificate SHA-256</span>
                </dt>
                <dd className="flex flex-col items-start gap-2 sm:col-span-2">
                  <code className="code-token text-[13px] leading-relaxed text-[var(--ink)]">{app.certSha256}</code>
                  <CopyChecksumButton value={app.certSha256 ?? ""} />
                </dd>
              </div>
            ))}
            <div className="grid grid-cols-1 gap-1 border-b border-[var(--line)] py-5 sm:grid-cols-3 sm:gap-6">
              <dt className="text-[14px] text-[var(--muted)]">Contact</dt>
              <dd className="text-[16px] sm:col-span-2">
                <a href={`mailto:${siteConfig.supportEmail}`} className="editorial-link text-[var(--ink)]">
                  {siteConfig.supportEmail}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section aria-labelledby="bug-title" className="relative isolate overflow-hidden">
        <ScrollPrintParallax
          fromY={-70}
          toY={70}
          className="absolute inset-0 -z-10"
          innerClassName="absolute inset-x-0 -top-[15%] h-[130%]"
        >
          <Image
            src="/images/studio/dark-mobile-craft.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover brightness-[0.42]"
          />
        </ScrollPrintParallax>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(10,11,14,0.85)_0%,rgba(10,11,14,0.2)_75%)]"
        />
        <div className="page-wrap py-[clamp(6rem,14vw,12rem)]">
          <SplitText
            as="h2"
            id="bug-title"
            text={"Found a bug?\nTell us."}
            className="type-poster text-[clamp(3.5rem,10vw,9.5rem)] text-[var(--ink)]"
          />
          <p className="type-lead mt-8 max-w-[40ch] text-[var(--ink)]/80">
            Reports go straight to the developer. Your device model and Android
            version help us reproduce it.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Magnetic>
              <Link href="/support" className="btn btn-primary">
                <RollLabel>Contact support</RollLabel>
              </Link>
            </Magnetic>
            <Link href="/support#apk-faq" className="btn btn-ghost">
              <RollLabel>APK install help</RollLabel>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
