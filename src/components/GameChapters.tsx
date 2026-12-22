"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Download } from "lucide-react";
import { Magnetic } from "@/components/Kinetic";
import { Snowfall } from "@/components/Snowfall";
import { RollLabel, StatusText, getAppDestination, getAppWorld } from "@/components/ui";
import { ZENKAI_CATALOG, type ZenkaiApp } from "@/data/catalog";

// must match the `stack` custom variant in globals.css
const STACK_QUERY = "(min-width: 1024px) and (min-height: 720px)";

// full-screen chapter per release; on large screens each one pins and the next slides over it
export function GameChapters() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [stackMode, setStackMode] = useState(false);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });

  useEffect(() => {
    const query = window.matchMedia(STACK_QUERY);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setStackMode(query.matches && !reduced.matches);
    sync();
    query.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    return () => {
      query.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
    };
  }, []);

  const total = ZENKAI_CATALOG.length;

  return (
    <div ref={containerRef} id="games" className="relative">
      {ZENKAI_CATALOG.map((app, idx) => (
        <Chapter
          key={app.id}
          app={app}
          index={idx}
          total={total}
          progress={scrollYProgress}
          stackMode={stackMode}
        />
      ))}
    </div>
  );
}

interface ChapterProps {
  readonly app: ZenkaiApp;
  readonly index: number;
  readonly total: number;
  readonly progress: MotionValue<number>;
  readonly stackMode: boolean;
}

function Chapter({ app, index, total, progress, stackMode }: ChapterProps) {
  const world = getAppWorld(app.id);
  const sectionRef = useRef<HTMLElement | null>(null);
  const isLast = index === total - 1;
  const segment = 1 / Math.max(1, total - 1);
  // the last chapter is never covered; keep every range inside 0..1 or scroll-linked animations throw
  const coverStart = isLast ? 0 : index * segment;
  const coverEnd = isLast ? 1 : Math.min(1, coverStart + segment);

  const scale = useTransform(progress, [coverStart, coverEnd], [1, isLast ? 1 : 0.9]);
  const dim = useTransform(progress, [coverStart, coverEnd], [0, isLast ? 0 : 0.7]);
  const radius = useTransform(progress, [coverStart, coverEnd], [0, isLast ? 0 : 28]);

  const { scrollYProgress: local } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const artY = useTransform(local, [0, 1], [90, -90]);
  const phoneBackY = useTransform(local, [0, 1], [160, -120]);
  const phoneFrontY = useTransform(local, [0, 1], [240, -200]);
  const titleX = useTransform(local, [0, 1], [60, -60]);

  const destination = getAppDestination(app);
  const headingId = `chapter-${app.id}`;

  return (
    <section
      ref={sectionRef}
      aria-labelledby={headingId}
      className="stack:sticky stack:top-0 stack:h-[100svh]"
    >
      <motion.div
        style={stackMode ? { scale, borderRadius: radius } : undefined}
        className="relative isolate h-full origin-top overflow-hidden"
      >
        <div
          className="relative flex h-full flex-col"
          style={{ backgroundColor: world.bg, "--world-accent": world.accent } as React.CSSProperties}
        >
          <div className="washi-overlay" aria-hidden="true" />
          {world.snow && <Snowfall className="opacity-60" density={0.5} />}

          <div className="page-wrap relative flex flex-1 flex-col pt-24 pb-14 stack:pt-[calc(var(--header-h)+1rem)] stack:pb-10">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-[rgba(245,244,239,0.14)] pb-4 text-[13px] text-[var(--muted)]">
              <span className="flex items-center gap-4">
                <span className="index-label text-[var(--ink)]">
                  0{index + 1} / 0{total}
                </span>
                <span style={{ color: world.accent }}>{world.kind}</span>
              </span>
              <span className="flex items-center gap-5">
                <StatusText status={app.status} />
                <code className="code-token hidden sm:inline">{app.packageId}</code>
              </span>
            </div>

            <div className="grid flex-1 grid-cols-1 items-center gap-10 pt-10 stack:grid-cols-12 stack:gap-8 stack:pt-6">
              <div className="stack:col-span-5">
                <motion.h2
                  id={headingId}
                  style={stackMode ? { x: titleX } : undefined}
                  className="type-poster text-[clamp(3.5rem,min(11vw,15vh),10rem)] text-[var(--ink)]"
                >
                  {app.name.replace(/\s*\(.*\)$/, "")}
                </motion.h2>
                <p className="type-lead mt-6 max-w-[30ch] text-[var(--ink)]">{world.tagline}</p>

                <dl className="mt-8 grid max-w-md grid-cols-3 border-t border-[rgba(245,244,239,0.14)]">
                  {world.facts.map((fact) => (
                    <div key={fact.label} className="border-r border-[rgba(245,244,239,0.14)] py-3 pr-3 pl-0 last:border-r-0 [&:not(:first-child)]:pl-4">
                      <dt className="text-[12px] text-[var(--muted)]">{fact.label}</dt>
                      <dd className="editorial-heading mt-1 text-[clamp(1.125rem,1.6vw,1.5rem)] leading-tight font-semibold text-[var(--ink)]">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Magnetic>
                    <Link
                      href={destination}
                      className="btn btn-light"
                    >
                      <RollLabel>
                        {app.detailRoute
                          ? `Explore ${app.name}`
                          : app.screenshots.length > 0
                            ? "Screens and specs"
                            : "See the details"}
                      </RollLabel>
                    </Link>
                  </Magnetic>
                  {app.apkDownloadUrl && (
                    <a href={app.apkDownloadUrl} download className="btn btn-ghost">
                      <Download size={16} aria-hidden="true" />
                      <RollLabel>{`APK ${app.apkSize ?? ""}`.trim()}</RollLabel>
                    </a>
                  )}
                  {app.status === "Coming Soon" &&
                    (app.uptodownUrl ? (
                      <a href={app.uptodownUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                        <RollLabel>Get it on Uptodown</RollLabel>
                      </a>
                    ) : (
                      <span className="inline-flex min-h-[3.25rem] items-center px-2 text-[14px] text-[var(--muted)]">
                        Coming soon to Uptodown
                      </span>
                    ))}
                </div>
              </div>

              <Link
                href={destination}
                tabIndex={-1}
                aria-hidden="true"
                data-cursor={app.detailRoute ? "Explore" : "Open"}
                className="relative block stack:col-span-7 stack:col-start-6"
              >
                <motion.div
                  style={stackMode ? { y: artY } : undefined}
                  className="relative aspect-[1024/500] overflow-hidden rounded-[1.25rem] shadow-[0_50px_100px_-40px_rgba(0,0,0,0.9)] ring-1 ring-[rgba(255,255,255,0.08)]"
                >
                  {app.featureGraphic && (
                    <Image
                      src={app.featureGraphic}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 92vw, 54vw"
                      className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.04]"
                    />
                  )}
                  {world.snow && <Snowfall density={1.6} />}
                </motion.div>

                {world.shots && (
                  <>
                    <motion.div
                      style={stackMode ? { y: phoneBackY } : undefined}
                      className="phone absolute -bottom-[14%] left-[6%] w-[22%] -rotate-[8deg]"
                    >
                      <div className="phone-screen">
                        <Image src={world.shots[1]} alt="" fill sizes="14vw" className="object-cover" />
                      </div>
                    </motion.div>
                    <motion.div
                      style={stackMode ? { y: phoneFrontY } : undefined}
                      className="phone absolute right-[7%] -bottom-[22%] w-[25%] rotate-[5deg]"
                    >
                      <div className="phone-screen">
                        <Image src={world.shots[0]} alt="" fill sizes="16vw" className="object-cover" />
                      </div>
                    </motion.div>
                  </>
                )}
              </Link>
            </div>
          </div>

          <motion.div
            aria-hidden="true"
            style={{ opacity: stackMode ? dim : 0 }}
            className="pointer-events-none absolute inset-0 bg-black"
          />
        </div>
      </motion.div>
    </section>
  );
}
