import Image from "next/image";
import Link from "next/link";
import { Download, Play } from "lucide-react";
import { LightSweep, Magnetic, ScrollWords, SplitText, VelocityMarquee } from "@/components/Kinetic";
import { PhoneStory } from "@/components/PhoneStory";
import { PlayableGame } from "@/components/PlayableGame";
import { DownloadOptions, ReleaseDetails } from "@/components/ReleaseBlocks";
import { IntroReveal, ScrollPrintParallax } from "@/components/ScrollPrimitives";
import { Snowfall } from "@/components/Snowfall";
import { RollLabel, StatusText, getAppWorld } from "@/components/ui";
import type { ZenkaiApp } from "@/data/catalog";

const hexToRgb = (hex: string) => {
  const value = hex.replace("#", "");
  const num = parseInt(value, 16);
  return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
};

// two-line poster title: split the name roughly in half on a word boundary
const posterTitle = (name: string) => {
  const words = name.split(" ");
  if (words.length < 2) {
    return name;
  }
  const cut = Math.ceil(words.length / 2);
  return `${words.slice(0, cut).join(" ")}\n${words.slice(cut).join(" ")}`;
};

interface ReleasePageProps {
  readonly app: ZenkaiApp;
}

// shared release page for every app without a bespoke page; driven entirely by catalog and world data
export function ReleasePage({ app }: ReleasePageProps) {
  const world = getAppWorld(app.id);
  const isGame = app.category === "Games";
  const online = app.permissions.includes("android.permission.INTERNET") && app.id === "manga";
  const firstShot = app.screenshots[world.story?.[0]?.shotIndex ?? 0];

  const specs = [
    { label: "Android", value: app.platform.replace("Android ", "") },
    { label: "Size", value: app.apkSize ?? "" },
    { label: "Version", value: `v${app.version}` },
    { label: "Network", value: online ? "Online, offline chapters" : "Fully offline" },
    { label: "Price", value: online ? "Free, no ad SDKs" : "Free, no ads" },
    {
      label: "Permissions",
      value: app.permissions.map((perm) => perm.replace("android.permission.", "")).join(" + "),
    },
  ];

  return (
    <div style={{ backgroundColor: world.bg }}>
      <section aria-labelledby="release-title" className="relative isolate overflow-hidden">
        {world.snow ? (
          <Snowfall className="-z-10 opacity-70" density={0.8} />
        ) : (
          <LightSweep rgb={hexToRgb(world.accent)} className="top-0 left-[25%] -z-10 h-[140%] w-[110vw]" />
        )}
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
                  {app.name}
                </li>
              </ol>
            </nav>
          </IntroReveal>

          <div className="grid flex-1 grid-cols-1 items-center gap-12 py-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6">
              <IntroReveal offsetY={12}>
                <p className="flex flex-wrap items-center gap-3 text-[14px]">
                  {app.icon && (
                    <Image src={app.icon} alt="" width={40} height={40} priority className="h-10 w-10 rounded-[11px]" />
                  )}
                  <span style={{ color: world.accent }}>{world.kind}</span>
                  <StatusText status={app.status} className="text-[var(--muted)]" />
                </p>
              </IntroReveal>
              <SplitText
                as="h1"
                id="release-title"
                trigger="intro"
                delay={0.1}
                text={posterTitle(app.name)}
                className="type-poster mt-6 text-[clamp(4.5rem,min(15vw,21vh),14rem)] text-[var(--ink)]"
              />
              <IntroReveal delay={0.35}>
                <p className="type-lead mt-8 max-w-[38ch] text-[var(--ink)]/85">{world.tagline}</p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  {app.apkDownloadUrl && (
                    <Magnetic>
                      <a href={app.apkDownloadUrl} download className="btn btn-primary">
                        <Download size={17} aria-hidden="true" />
                        <RollLabel>{`Download APK, ${app.apkSize}`}</RollLabel>
                      </a>
                    </Magnetic>
                  )}
                  {app.uptodownUrl && (
                    <Magnetic>
                      <a
                        href={app.uptodownUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={app.apkDownloadUrl ? "btn btn-ghost" : "btn btn-primary"}
                      >
                        <RollLabel>Get it on Uptodown</RollLabel>
                      </a>
                    </Magnetic>
                  )}
                  {app.playUrl && (
                    <Link href="#play" className="btn btn-ghost">
                      <Play size={15} fill="currentColor" aria-hidden="true" />
                      <RollLabel>Play in your browser</RollLabel>
                    </Link>
                  )}
                </div>
              </IntroReveal>
            </div>

            <IntroReveal delay={0.25} offsetY={60} className="relative mb-16 lg:col-span-6 lg:mb-0">
              <div className="relative">
                <div className="relative aspect-[1024/500] overflow-hidden rounded-[1.25rem] shadow-[0_50px_100px_-40px_rgba(0,0,0,0.9)] ring-1 ring-[rgba(255,255,255,0.08)]">
                  {app.featureGraphic && (
                    <Image
                      src={app.featureGraphic}
                      alt={`${app.name} key art`}
                      fill
                      priority
                      sizes="(max-width: 1024px) 92vw, 46vw"
                      className="object-cover"
                    />
                  )}
                  {world.snow && <Snowfall density={1.6} />}
                </div>
                {firstShot && (
                  <div className="phone absolute -bottom-[30%] left-[4%] w-[26%] -rotate-[7deg] sm:-bottom-[24%]">
                    <div className="phone-screen">
                      <Image src={firstShot.src} alt={firstShot.alt} fill sizes="13vw" className="object-cover" />
                    </div>
                  </div>
                )}
              </div>
            </IntroReveal>
          </div>

          <IntroReveal delay={0.5}>
            <dl className="grid grid-cols-2 border-t border-[rgba(245,244,239,0.14)] sm:grid-cols-3 lg:grid-cols-6">
              {specs.map((spec) => (
                <div key={spec.label} className="border-b border-[rgba(245,244,239,0.14)] py-4 pr-4 lg:border-b-0">
                  <dt className="text-[12px] text-[var(--muted)]">{spec.label}</dt>
                  <dd className="mt-1 text-[15px] font-medium text-[var(--ink)]">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </IntroReveal>
        </div>
      </section>

      {world.ticker && (
        <section aria-label={`${app.name} at a glance`} className="border-y border-[rgba(245,244,239,0.12)] py-5">
          <VelocityMarquee baseVelocity={-2.4}>
            {world.ticker.map((item) => (
              <span key={item} className="flex items-center">
                <span className="type-poster px-[2.2vw] text-[clamp(2.5rem,6vw,5.5rem)] text-[var(--ink)]">{item}</span>
                <span aria-hidden="true" className="block h-3 w-3 rotate-45" style={{ backgroundColor: world.accent }} />
              </span>
            ))}
          </VelocityMarquee>
        </section>
      )}

      <section aria-label={`About ${app.name}`} className="py-[clamp(6rem,12vw,10rem)]">
        <div className="page-wrap grid grid-cols-1 gap-8 lg:grid-cols-12">
          <p className="index-label lg:col-span-2">{isGame ? "The game" : "The app"}</p>
          <ScrollWords
            tokens={[app.summary]}
            className="editorial-heading text-[clamp(1.5rem,2.7vw,2.6rem)] leading-[1.2] font-medium tracking-[-0.02em] text-[var(--ink)] lg:col-span-10"
          />
        </div>
      </section>

      {world.story && app.screenshots.length > 0 && (
        <section aria-labelledby="inside-title" className="pb-[clamp(4rem,8vw,6rem)]">
          <div className="page-wrap">
            <SplitText
              as="h2"
              id="inside-title"
              text={isGame ? "Inside the game" : "Inside the app"}
              className="type-poster mb-6 text-[clamp(3rem,7vw,6.5rem)] text-[var(--ink)] lg:mb-0"
            />
            <PhoneStory appName={app.name} screenshots={app.screenshots} steps={world.story} accent={world.accent} />
          </div>
        </section>
      )}

      {app.playUrl && (
        <section
          id="play"
          aria-labelledby="play-title"
          className="scroll-mt-20 bg-[rgba(0,0,0,0.22)] py-[clamp(5rem,10vw,8rem)]"
        >
          <div className="page-wrap grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <SplitText
                as="h2"
                id="play-title"
                text={"Play it\nnow"}
                className="type-poster text-[clamp(3rem,7vw,6.5rem)] text-[var(--ink)]"
              />
              <p className="mt-6 max-w-[34ch] text-[16px] leading-relaxed text-[var(--muted)]">
                The actual game, the same files that ship inside the APK, running in your
                browser. On a phone, open it full screen.
              </p>
            </div>
            <div className="lg:col-span-8">
              <PlayableGame
                title={app.name}
                src={app.playUrl}
                poster={app.screenshots[0]?.src ?? app.icon ?? ""}
                accent={world.accent}
                controls={world.controls}
              />
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="features-title" className="py-[clamp(6rem,12vw,10rem)]">
        <div className="page-wrap">
          <SplitText
            as="h2"
            id="features-title"
            text="What's inside"
            className="type-poster mb-10 text-[clamp(3rem,7vw,6.5rem)] text-[var(--ink)]"
          />
          <ul className="border-t border-[var(--line)]">
            {app.highlights.map((item, idx) => (
              <li
                key={item}
                className="group relative grid grid-cols-1 gap-2 overflow-hidden border-b border-[var(--line)] py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:py-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-[3px] origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
                  style={{ backgroundColor: world.accent }}
                />
                <span className="index-label sm:col-span-1 sm:pl-4">0{idx + 1}</span>
                <p className="editorial-heading text-[clamp(1.375rem,2.6vw,2.25rem)] leading-tight font-medium text-[var(--ink)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3 sm:col-span-11">
                  {item}
                </p>
              </li>
            ))}
          </ul>

          {world.tags && (
            <div className="mt-20 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
              {world.tags.map((group) => (
                <div key={group.title}>
                  <h3 className="text-[13px] text-[var(--muted)]">{group.title}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-[rgba(245,244,239,0.16)] px-3.5 py-1.5 text-[14px] text-[var(--ink)] transition-[background-color,border-color,color] duration-300 hover:border-transparent hover:bg-[var(--tag-hover)] hover:text-[#0A0B0E]"
                        style={{ "--tag-hover": world.accent } as React.CSSProperties}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section id="download" aria-labelledby="download-title" className="relative isolate scroll-mt-20 overflow-hidden">
        {world.bandArt && (
          <ScrollPrintParallax
            fromY={-60}
            toY={60}
            className="absolute inset-0 -z-10"
            innerClassName="absolute inset-x-0 -top-[15%] h-[130%]"
          >
            <Image src={world.bandArt} alt="" fill sizes="100vw" className="object-cover opacity-35 blur-[3px]" />
          </ScrollPrintParallax>
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{ background: `linear-gradient(180deg, ${world.bg} 0%, ${world.bg}99 45%, ${world.bg} 100%)` }}
        />
        <div className="page-wrap py-[clamp(6rem,12vw,10rem)]">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <SplitText
                as="h2"
                id="download-title"
                text={`Get\n${app.name}`}
                className="type-poster text-[clamp(3.5rem,8vw,7.5rem)] text-[var(--ink)]"
              />
              <p className="type-lead mt-8 max-w-[34ch] text-[var(--ink)]/80">
                {app.apkDownloadUrl
                  ? "Download the APK straight from here, or get it from Uptodown. Same signed build either way."
                  : "Get it from Uptodown, where the signed build is published."}
              </p>
            </div>
            <div className="lg:col-span-7">
              <DownloadOptions app={app} />
              <ReleaseDetails app={app} className="mt-10" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
