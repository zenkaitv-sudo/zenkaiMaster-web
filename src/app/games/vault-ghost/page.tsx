import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Download, ExternalLink } from "lucide-react";
import { CopyChecksumButton } from "@/components/CopyChecksumButton";
import {
  LightSweep,
  Magnetic,
  ScrollWords,
  SplitText,
  VelocityMarquee,
} from "@/components/Kinetic";
import { PhoneStory, type StoryStep } from "@/components/PhoneStory";
import { PlayableGame } from "@/components/PlayableGame";
import { IntroReveal, ScrollPrintParallax } from "@/components/ScrollPrimitives";
import { RollLabel, getAppWorld } from "@/components/ui";
import { GadgetRows, MilestoneTrack, SuitTrack, TierBar } from "@/components/VaultGhostSystems";
import { siteConfig } from "@/data/site";
import { VAULT_GHOST_DETAILS, ZENKAI_CATALOG } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Vault Ghost: Android Stealth Infiltration Game",
  description:
    "Official Vault Ghost (com.zenkaimaster.vaultghost v1.0.0) product page. 100 infiltration stages, Daily Vault Heist, Endless Vault, multi-touch gadgets, 542 KB APK, 100% offline.",
};

const STORY_STEPS: readonly StoryStep[] = [
  {
    title: "Pick your heist",
    body: "Campaign, Quick Play, Daily Heist and Endless Vault sit one tap from the title screen, next to the Armory, the Guide and Settings.",
    shotIndex: 0,
  },
  {
    title: "100 stages, four tiers",
    body: "Mission Select maps the campaign from Easy to Very Hard, with a stage preview, your coins and stars, and an S-Rank target for every vault.",
    shotIndex: 1,
  },
  {
    title: "Played with one thumb",
    body: "Steer with the Thumb Steer Pad and fire gadgets with another finger. Back-Stun, Decoy Ping and Smoke Bomb all work while you keep moving.",
    shotIndex: 3,
  },
  {
    title: "Suit up",
    body: "Stars unlock five Nyx suits in the Shadow Armory. Coins go into the Gadget Lab for upgrades like the Shock Glove and Smoke Pouches.",
    shotIndex: 2,
  },
  {
    title: "Endless Vault",
    body: "Procedural floors keep coming until you get caught. Watch for drone sonar, paired secret ducts, and glass and puddles that give your steps away.",
    shotIndex: 4,
  },
  {
    title: "The Field Manual",
    body: "Nine animated diagram cards cover controls, cover, gadgets, noise and enemies, all readable offline.",
    shotIndex: 5,
  },
];

const SPECS = [
  { label: "Android", value: "7.0 and newer" },
  { label: "APK size", value: VAULT_GHOST_DETAILS.apkSize },
  { label: "Version", value: `v${VAULT_GHOST_DETAILS.versionName}` },
  { label: "Network", value: "Fully offline" },
  { label: "Price", value: "Free, no ads" },
  { label: "Permissions", value: "VIBRATE only" },
] as const;

const TICKER = ["100 stages", "Daily Vault Heist", "Endless Vault", "5 Nyx suits", "Zero ads", "542 KB"] as const;

// vault ghost product page: night-blue world, pinned phone story, systems drawn to scale, signing record
export default function VaultGhostPage() {
  const vaultGhost = ZENKAI_CATALOG[0];
  const world = getAppWorld(vaultGhost.id);

  const signatureRows = [
    { label: "Package name", value: VAULT_GHOST_DETAILS.packageId },
    {
      label: "Release file",
      value: `${VAULT_GHOST_DETAILS.apkFileName} (${VAULT_GHOST_DETAILS.apkSize})`,
    },
    {
      label: "SDK range",
      value: `minSdk ${VAULT_GHOST_DETAILS.minSdk} / targetSdk ${VAULT_GHOST_DETAILS.targetSdk}`,
    },
    { label: "Certificate owner", value: VAULT_GHOST_DETAILS.keystoreOwner },
    { label: "SHA-1", value: VAULT_GHOST_DETAILS.sha1 },
  ] as const;

  return (
    <div style={{ backgroundColor: world.bg }}>
      <section aria-labelledby="vg-title" className="relative isolate overflow-hidden">
        <LightSweep className="top-0 left-[25%] -z-10 h-[140%] w-[110vw]" />
        <div className="washi-overlay" aria-hidden="true" />

        <div className="page-wrap relative flex min-h-[100svh] flex-col pt-[calc(var(--header-h)+1.5rem)] pb-10">
          <IntroReveal offsetY={10}>
            <nav aria-label="Breadcrumb" className="text-[13px] text-[var(--muted)]">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="link-draw hover:text-[var(--ink)]">
                    Studio
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/apps" className="link-draw hover:text-[var(--ink)]">
                    Catalog
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-[var(--ink)]">
                  Vault Ghost
                </li>
              </ol>
            </nav>
          </IntroReveal>

          <div className="grid flex-1 grid-cols-1 items-center gap-12 py-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6">
              <IntroReveal offsetY={12}>
                <p className="flex items-center gap-3 text-[14px]">
                  <Image
                    src="/images/vault-ghost/app_icon_512.webp"
                    alt=""
                    width={40}
                    height={40}
                    priority
                    className="h-10 w-10 rounded-[11px]"
                  />
                  <span style={{ color: world.accent }}>Out now on Android</span>
                </p>
              </IntroReveal>
              <SplitText
                as="h1"
                id="vg-title"
                trigger="intro"
                delay={0.1}
                text={"Vault\nGhost"}
                className="type-poster mt-6 text-[clamp(5rem,min(17vw,22vh),15rem)] text-[var(--ink)]"
              />
              <IntroReveal delay={0.35}>
                <p className="type-lead mt-8 max-w-[38ch] text-[var(--ink)]/85">
                  {VAULT_GHOST_DETAILS.shortDescription}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Magnetic>
                    <a
                      href={siteConfig.vaultGhostApkPath}
                      download={VAULT_GHOST_DETAILS.apkFileName}
                      className="btn btn-primary"
                    >
                      <Download size={17} aria-hidden="true" />
                      <RollLabel>{`Download APK, ${VAULT_GHOST_DETAILS.apkSize}`}</RollLabel>
                    </a>
                  </Magnetic>
                  {siteConfig.vaultGhostUptodownUrl && (
                    <a
                      href={siteConfig.vaultGhostUptodownUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost"
                    >
                      <RollLabel>Uptodown</RollLabel>
                      <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  )}
                  <Link href="#play" className="btn btn-ghost">
                    <RollLabel>Play in your browser</RollLabel>
                  </Link>
                </div>
              </IntroReveal>
            </div>

            <IntroReveal delay={0.25} offsetY={60} className="relative mb-16 lg:col-span-6 lg:mb-0">
              <div className="relative">
                <div className="relative aspect-[1024/500] overflow-hidden rounded-[1.25rem] shadow-[0_50px_100px_-40px_rgba(0,0,0,0.9)] ring-1 ring-[rgba(255,255,255,0.08)]">
                  <Image
                    src="/images/vault-ghost/feature_graphic_1024x500.webp"
                    alt="Vault Ghost key art: Nyx and an armored Warden caught in a flashlight beam"
                    fill
                    priority
                    sizes="(max-width: 1024px) 92vw, 46vw"
                    className="object-cover"
                  />
                </div>
                <div className="phone absolute -bottom-[30%] left-[4%] w-[26%] -rotate-[7deg] sm:-bottom-[24%]">
                  <div className="phone-screen">
                    <Image
                      src="/images/vault-ghost/app_screenshot_4.webp"
                      alt="Vault Ghost gameplay with the Thumb Steer Pad and gadget buttons"
                      fill
                      sizes="13vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </IntroReveal>
          </div>

          <IntroReveal delay={0.5}>
            <dl className="grid grid-cols-2 border-t border-[rgba(245,244,239,0.14)] sm:grid-cols-3 lg:grid-cols-6">
              {SPECS.map((spec) => (
                <div key={spec.label} className="border-b border-[rgba(245,244,239,0.14)] py-4 pr-4 lg:border-b-0">
                  <dt className="text-[12px] text-[var(--muted)]">{spec.label}</dt>
                  <dd className="mt-1 text-[15px] font-medium text-[var(--ink)]">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </IntroReveal>
        </div>
      </section>

      <section aria-label="Vault Ghost at a glance" className="border-y border-[rgba(245,244,239,0.12)] py-5">
        <VelocityMarquee baseVelocity={-2.4}>
          {TICKER.map((item) => (
            <span key={item} className="flex items-center">
              <span className="type-poster px-[2.2vw] text-[clamp(2.5rem,6vw,5.5rem)] text-[var(--ink)]">
                {item}
              </span>
              <span aria-hidden="true" className="block h-3 w-3 rotate-45" style={{ backgroundColor: world.accent }} />
            </span>
          ))}
        </VelocityMarquee>
      </section>

      <section aria-label="About the game" className="py-[clamp(6rem,12vw,10rem)]">
        <div className="page-wrap grid grid-cols-1 gap-8 lg:grid-cols-12">
          <p className="index-label lg:col-span-2">The job</p>
          <ScrollWords
            tokens={[VAULT_GHOST_DETAILS.fullDescription]}
            className="editorial-heading text-[clamp(1.5rem,2.7vw,2.6rem)] leading-[1.2] font-medium tracking-[-0.02em] text-[var(--ink)] lg:col-span-10"
          />
        </div>
      </section>

      <section aria-labelledby="cast-title" className="overflow-hidden pb-[clamp(6rem,12vw,10rem)]">
        <div className="page-wrap">
          <SplitText
            as="h2"
            id="cast-title"
            text="The cast"
            className="type-poster text-[clamp(3rem,7vw,6.5rem)] text-[var(--ink)]"
          />
          <div className="mt-10 grid grid-cols-1 gap-16 lg:mt-4 lg:grid-cols-12 lg:gap-6">
            <figure className="lg:col-span-7">
              <ScrollPrintParallax fromY={40} toY={-40}>
                <div className="relative aspect-[1344/756] [mask-image:radial-gradient(ellipse_62%_60%_at_50%_50%,#000_55%,transparent_100%)]">
                  <Image
                    src="/images/vault-ghost/character_nyx.webp"
                    alt="Character art for Nyx, the hider"
                    fill
                    sizes="(max-width: 1024px) 94vw, 56vw"
                    className="object-cover"
                  />
                </div>
              </ScrollPrintParallax>
              <figcaption className="mt-2 max-w-[38ch] lg:ml-[8%]">
                <p className="index-label" style={{ color: "#67E8F9" }}>
                  The hider
                </p>
                <h3 className="type-poster mt-2 text-[clamp(2.75rem,5vw,4.5rem)] text-[var(--ink)]">Nyx</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-[var(--muted)]">
                  A shadow rogue in a midnight cloak and cyan goggles. Hide in crates,
                  bushes and lockers, and unlock four more suits with the stars you earn.
                </p>
              </figcaption>
            </figure>

            <figure className="lg:col-span-7 lg:col-start-6 lg:-mt-40">
              <ScrollPrintParallax fromY={90} toY={-60}>
                <div className="relative aspect-[1344/756] [mask-image:radial-gradient(ellipse_62%_60%_at_50%_50%,#000_55%,transparent_100%)]">
                  <Image
                    src="/images/vault-ghost/character_warden.webp"
                    alt="Character art for a Warden, the seeker"
                    fill
                    sizes="(max-width: 1024px) 94vw, 56vw"
                    className="object-cover"
                  />
                </div>
              </ScrollPrintParallax>
              <figcaption className="mt-2 max-w-[38ch] lg:ml-auto lg:mr-[8%]">
                <p className="index-label" style={{ color: world.accent }}>
                  The seekers
                </p>
                <h3 className="type-poster mt-2 text-[clamp(2.75rem,5vw,4.5rem)] text-[var(--ink)]">
                  The Wardens
                </h3>
                <p className="mt-3 text-[16px] leading-relaxed text-[var(--muted)]">
                  Flashlight patrols that grow into Elite guards and twin-beam Chief
                  Warden bosses, backed by sonar Hover Drones, wall cameras and laser
                  barriers. Hack a Security Terminal to shut the cameras and lasers down.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section aria-labelledby="inside-title" className="pb-[clamp(4rem,8vw,6rem)]">
        <div className="page-wrap">
          <SplitText
            as="h2"
            id="inside-title"
            text="Inside the game"
            className="type-poster mb-6 text-[clamp(3rem,7vw,6.5rem)] text-[var(--ink)] lg:mb-0"
          />
          <PhoneStory
            appName={vaultGhost.name}
            screenshots={vaultGhost.screenshots}
            steps={STORY_STEPS}
            accent={world.accent}
          />
        </div>
      </section>

      <section aria-labelledby="play-title" id="play" className="relative isolate scroll-mt-20 overflow-hidden py-[clamp(5rem,10vw,8rem)]">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <Image
            src="/images/vault-ghost/welcome_bg.webp"
            alt=""
            fill
            sizes="100vw"
            className="scale-110 object-cover opacity-40 blur-2xl"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#07111C_0%,rgba(7,17,28,0.4)_40%,rgba(7,17,28,0.4)_60%,#07111C_100%)]" />
        </div>
        <div className="page-wrap grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SplitText
              as="h2"
              id="play-title"
              text={"Play it\nnow"}
              className="type-poster text-[clamp(3rem,7vw,6.5rem)] text-[var(--ink)]"
            />
            <p className="mt-6 max-w-[34ch] text-[16px] leading-relaxed text-[var(--muted)]">
              This is the actual game, the same files that ship inside the APK, running
              in your browser. On a phone, open it full screen and play with your thumb.
            </p>
          </div>
          <div className="lg:col-span-8">
            <PlayableGame
              title={vaultGhost.name}
              src={vaultGhost.playUrl ?? "/play/vault-ghost/index.html"}
              poster="/images/vault-ghost/app_screenshot_1.webp"
              accent={world.accent}
              controls={world.controls}
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="tiers-title" className="py-[clamp(6rem,12vw,10rem)]">
        <div className="page-wrap">
          <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SplitText
              as="h2"
              id="tiers-title"
              text={"One hundred\nvaults"}
              className="type-poster text-[clamp(3rem,7vw,6.5rem)] text-[var(--ink)]"
            />
            <p className="max-w-[40ch] text-[16px] leading-relaxed text-[var(--muted)]">
              Built for one-handed portrait play using either the proportional Thumb
              Steer Pad or Tap-to-Glide wall pathfinding. When time runs short, optional
              support drops appear: {VAULT_GHOST_DETAILS.supportDrops.join(", ")}.
            </p>
          </div>
          <TierBar />

          <div className="mt-24">
            <h3 className="type-h3 text-[var(--ink)]">Milestones along the way</h3>
            <p className="mt-2 max-w-[56ch] text-[15px] text-[var(--muted)]">
              Plus a Daily Vault Heist with a fresh seeded layout every day, and Endless
              Vault for when the campaign is done.
            </p>
            <div className="mt-8">
              <MilestoneTrack />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="gadgets-title" className="pb-[clamp(6rem,12vw,10rem)]">
        <div className="page-wrap">
          <SplitText
            as="h2"
            id="gadgets-title"
            text="Gadget Lab"
            className="type-poster mb-10 text-[clamp(3rem,7vw,6.5rem)] text-[var(--ink)]"
          />
          <GadgetRows />

          <div className="mt-24">
            <h3 className="type-h3 text-[var(--ink)]">Shadow Armory</h3>
            <p className="mt-2 text-[15px] text-[var(--muted)]">
              Five Nyx suits, unlocked by the stars you earn.
            </p>
            <div className="mt-10">
              <SuitTrack />
            </div>
          </div>

          <div className="mt-24 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h3 className="type-h3 text-[var(--ink)]">Visual Field Manual</h3>
              <p className="mt-2 text-[15px] text-[var(--muted)]">
                Nine animated diagram cards, inside the game and offline.
              </p>
            </div>
            <ol className="grid grid-cols-1 gap-x-10 border-t border-[var(--line)] sm:grid-cols-2 lg:col-span-8">
              {VAULT_GHOST_DETAILS.fieldManualTopics.map((topic, idx) => (
                <li
                  key={topic}
                  className="flex items-baseline gap-4 border-b border-[var(--line)] py-4 text-[15px] leading-snug text-[var(--ink)]"
                >
                  <span className="index-label shrink-0">0{idx + 1}</span>
                  {topic}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="verify" aria-labelledby="verify-title" className="scroll-mt-24 bg-[var(--bg)] py-[clamp(6rem,12vw,10rem)]">
        <div className="page-wrap grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="verify-title" className="type-head text-[var(--ink)]">
              Check before you install
            </h2>
            <p className="mt-5 max-w-[36ch] text-[16px] leading-relaxed text-[var(--muted)]">
              Compare your download against the release keystore fingerprints. If the
              SHA-256 doesn&apos;t match, don&apos;t install it, and tell us where you got it.
            </p>
            <Link href="/privacy" className="link-draw mt-6 inline-flex min-h-11 items-center text-[15px] text-[var(--ink)]">
              Vault Ghost privacy details
            </Link>
          </div>
          <div className="lg:col-span-8">
            <dl className="border-t border-[var(--line)]">
              {signatureRows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 gap-1 border-b border-[var(--line)] py-5 sm:grid-cols-3 sm:gap-6"
                >
                  <dt className="text-[14px] text-[var(--muted)]">{row.label}</dt>
                  <dd className="sm:col-span-2">
                    <code className="code-token text-[14px] leading-relaxed text-[var(--ink)]">{row.value}</code>
                  </dd>
                </div>
              ))}
              <div className="grid grid-cols-1 gap-1 border-b border-[var(--line)] py-5 sm:grid-cols-3 sm:gap-6">
                <dt className="text-[14px] text-[var(--muted)]">SHA-256</dt>
                <dd className="flex flex-col items-start gap-3 sm:col-span-2">
                  <code className="code-token text-[14px] leading-relaxed text-[var(--ink)]">
                    {VAULT_GHOST_DETAILS.sha256}
                  </code>
                  <CopyChecksumButton value={VAULT_GHOST_DETAILS.sha256} />
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section aria-labelledby="get-title" className="relative isolate overflow-hidden">
        <ScrollPrintParallax
          fromY={-60}
          toY={60}
          className="absolute inset-0 -z-10"
          innerClassName="absolute inset-x-0 -top-[15%] h-[130%]"
        >
          <Image
            src="/images/vault-ghost/feature_graphic_1024x500.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-40 blur-[2px]"
          />
        </ScrollPrintParallax>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#0A0B0E_0%,rgba(7,17,28,0.6)_50%,#07111C_100%)]" />
        <div className="page-wrap flex flex-col items-start py-[clamp(6rem,14vw,12rem)] lg:items-center lg:text-center">
          <SplitText
            as="h2"
            id="get-title"
            text={"Get\nVault Ghost"}
            className="type-poster text-[clamp(4rem,12vw,11rem)] text-[var(--ink)]"
          />
          <p className="type-lead mt-8 max-w-[40ch] text-[var(--ink)]/80">
            {VAULT_GHOST_DETAILS.priceModel}. Android 7.0 or newer.
          </p>
          <div className="mt-10 flex flex-wrap gap-3 lg:justify-center">
            <Magnetic>
              <a
                href={siteConfig.vaultGhostApkPath}
                download={VAULT_GHOST_DETAILS.apkFileName}
                className="btn btn-primary"
              >
                <Download size={17} aria-hidden="true" />
                <RollLabel>{`Download APK, ${VAULT_GHOST_DETAILS.apkSize}`}</RollLabel>
              </a>
            </Magnetic>
            <Link href="/support#apk-faq" className="btn btn-ghost">
              <RollLabel>How to install</RollLabel>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
