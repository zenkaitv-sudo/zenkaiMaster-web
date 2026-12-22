"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { Magnetic } from "@/components/Kinetic";
import { useIntroActive } from "@/components/MotionProvider";
import { RollLabel, StatusText, getAppDestination, getAppWorld } from "@/components/ui";
import { ZENKAI_CATALOG } from "@/data/catalog";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const CYCLE_MS = 4200;

// the hero needs a portrait capture per verb; landscape or capture-less releases appear further down
const HERO_APPS = ZENKAI_CATALOG.filter((app) => Boolean(getAppWorld(app.id).heroShot));

// home hero: one verb per release, hovering or cycling swaps the phone, the colour world, and the caption
export function HeroVerbs() {
  const introActive = useIntroActive();
  const [activeIdx, setActiveIdx] = useState(0);
  const [held, setHeld] = useState(false);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const tiltY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-12, 12]), { stiffness: 120, damping: 18 });
  const tiltX = useSpring(useTransform(pointerY, [-0.5, 0.5], [9, -9]), { stiffness: 120, damping: 18 });
  const artX = useSpring(useTransform(pointerX, [-0.5, 0.5], [24, -24]), { stiffness: 60, damping: 20 });
  const artY = useSpring(useTransform(pointerY, [-0.5, 0.5], [16, -16]), { stiffness: 60, damping: 20 });
  const kanjiX = useSpring(useTransform(pointerX, [-0.5, 0.5], [-40, 40]), { stiffness: 50, damping: 20 });

  useEffect(() => {
    if (held || introActive) {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        setActiveIdx((idx) => (idx + 1) % HERO_APPS.length);
      }
    }, CYCLE_MS);
    return () => window.clearInterval(id);
  }, [held, introActive]);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const activeApp = HERO_APPS[activeIdx] ?? HERO_APPS[0];
  const world = getAppWorld(activeApp.id);
  const shown = !introActive;

  return (
    <section
      aria-labelledby="hero-title"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden"
    >
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 -z-30"
        animate={{ backgroundColor: world.bg }}
        transition={{ duration: 1.4, ease: EASE_EXPO }}
      />

      <motion.div
        aria-hidden="true"
        style={{ x: artX, y: artY }}
        className="absolute -inset-10 -z-20 mix-blend-luminosity"
      >
        <motion.div
          className="relative h-full w-full"
          initial={{ scale: 1.25, opacity: 0 }}
          animate={shown ? { scale: 1.06, opacity: 0.6 } : { scale: 1.25, opacity: 0 }}
          transition={{ duration: 2.4, ease: EASE_EXPO }}
        >
          <Image
            src="/images/studio/dark-game-stage.webp"
            alt=""
            fill
            priority
            sizes="110vw"
            className="object-cover object-[70%_50%]"
          />
        </motion.div>
      </motion.div>

      <motion.span
        aria-hidden="true"
        lang="ja"
        style={{ x: kanjiX }}
        className="jp-mark pointer-events-none absolute -right-[6vw] bottom-[-14vh] -z-10 text-[clamp(14rem,42vw,40rem)] leading-none font-bold text-transparent [-webkit-text-stroke:1px_rgba(245,244,239,0.08)] select-none"
      >
        全開
      </motion.span>

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,11,14,0.55)_0%,rgba(10,11,14,0)_30%,rgba(10,11,14,0)_60%,#0A0B0E_100%)]"
      />
      <div className="washi-overlay" aria-hidden="true" />

      <div className="page-wrap relative flex flex-1 flex-col pt-[calc(var(--header-h)+1.5rem)] pb-8 sm:pb-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: shown ? 1 : 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="flex items-center justify-between gap-4 border-b border-[var(--line)] pb-4 text-[13px] text-[var(--muted)]"
        >
          <span>Independent Android studio, {siteConfig.locationLabel}</span>
          <span className="hidden sm:inline">
            全開 <span className="text-[var(--faint)]">(zenkai)</span>: full throttle
          </span>
        </motion.div>

        <div className="grid flex-1 grid-cols-1 items-center gap-8 py-8 lg:grid-cols-12 lg:gap-6 lg:py-6">
          <h1 id="hero-title" className="lg:col-span-7">
            <span className="sr-only">
              Sneak, stack, read: Android games and apps by {siteConfig.organizationName}.
            </span>
            <span aria-hidden="true" className="flex flex-col">
              {HERO_APPS.map((app, idx) => {
                const appWorld = getAppWorld(app.id);
                const isActive = idx === activeIdx;
                return (
                  <span key={app.id} className="block overflow-hidden py-[0.04em]">
                    <motion.span
                      className="block"
                      initial={{ y: "105%" }}
                      animate={{ y: shown ? "0%" : "105%" }}
                      transition={{ duration: 1.1, delay: shown ? 0.15 + idx * 0.09 : 0, ease: EASE_EXPO }}
                    >
                      <Link
                        href={getAppDestination(app)}
                        tabIndex={-1}
                        data-cursor="Open"
                        onPointerEnter={() => {
                          setActiveIdx(idx);
                          setHeld(true);
                        }}
                        onPointerLeave={() => setHeld(false)}
                        className="group/verb inline-flex items-start gap-3 sm:gap-5"
                      >
                        <span
                          className={cn(
                            "type-poster text-[clamp(4.5rem,min(22vw,18vh),13rem)] transition-[color,-webkit-text-stroke-color] duration-500",
                            isActive ? "text-[var(--ink)]" : "text-outline"
                          )}
                        >
                          {appWorld.verb}.
                        </span>
                        <span
                          className={cn(
                            "mt-[0.6em] hidden flex-col text-[13px] leading-tight transition-opacity duration-500 sm:flex",
                            isActive ? "opacity-100" : "opacity-0 group-hover/verb:opacity-60"
                          )}
                        >
                          <span className="index-label">0{idx + 1}</span>
                          <span className="mt-1 font-medium text-[var(--ink)]">{app.name}</span>
                        </span>
                      </Link>
                    </motion.span>
                  </span>
                );
              })}
            </span>
          </h1>

          <motion.div
            className="flex items-center gap-6 lg:col-span-5 lg:items-end lg:justify-end lg:gap-8"
            initial={{ opacity: 0, y: 80, rotate: 6 }}
            animate={shown ? { opacity: 1, y: 0, rotate: 0 } : { opacity: 0, y: 80, rotate: 6 }}
            transition={{ duration: 1.3, delay: shown ? 0.35 : 0, ease: EASE_EXPO }}
          >
            <div className="w-[40%] max-w-[200px] shrink-0 [perspective:1200px] lg:w-[min(17vw,22vh)] lg:max-w-none">
              <motion.div style={{ rotateX: tiltX, rotateY: tiltY }} className="phone">
                <div className="phone-screen">
                  <AnimatePresence initial={false}>
                    <motion.div
                      key={activeApp.id}
                      className="absolute inset-0"
                      initial={{ clipPath: "inset(100% 0 0 0)", scale: 1.15, zIndex: 2 }}
                      animate={{ clipPath: "inset(0% 0 0 0)", scale: 1, zIndex: 2 }}
                      exit={{ zIndex: 1, scale: 0.94, opacity: 0.3 }}
                      transition={{ duration: 0.9, ease: EASE_EXPO }}
                    >
                      <Image
                        src={world.heroShot ?? "/images/vault-ghost/app_screenshot_4.webp"}
                        alt={`${activeApp.name} running on an Android phone`}
                        fill
                        priority={activeIdx === 0}
                        sizes="(max-width: 1024px) 40vw, 240px"
                        className="object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>

            <div className="min-w-0 lg:w-[clamp(180px,14vw,240px)] lg:pb-4">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeApp.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: EASE_EXPO }}
                >
                  <p className="text-[13px]" style={{ color: world.accent }}>
                    {world.kind}
                  </p>
                  <p className="editorial-heading mt-1 text-[22px] font-semibold text-[var(--ink)]">
                    {activeApp.name}
                  </p>
                  <StatusText status={activeApp.status} className="mt-1 text-[13px] text-[var(--muted)]" />
                  <Link
                    href={getAppDestination(activeApp)}
                    className="link-draw mt-3 inline-flex min-h-11 items-center text-[14px] font-medium text-[var(--ink)]"
                  >
                    {activeApp.detailRoute ? "Open the game page" : "See screens and specs"}
                  </Link>
                </motion.div>
              </AnimatePresence>
              <div aria-hidden="true" className="mt-4 hidden gap-1.5 lg:flex">
                {HERO_APPS.map((app, idx) => (
                  <span key={app.id} className="h-[2px] flex-1 overflow-hidden bg-[var(--line)]">
                    {idx === activeIdx && (
                      <motion.span
                        key={`${app.id}-${held ? "held" : "run"}`}
                        className="block h-full origin-left bg-[var(--ink)]"
                        initial={{ scaleX: held ? 1 : 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: held ? 0 : CYCLE_MS / 1000, ease: "linear" }}
                      />
                    )}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 1, delay: shown ? 0.55 : 0, ease: EASE_EXPO }}
          className="grid grid-cols-1 items-end gap-6 border-t border-[var(--line)] pt-6 lg:grid-cols-12"
        >
          <p className="max-w-[44ch] text-[16px] leading-relaxed text-[var(--muted)] lg:col-span-5">
            Small Android games that run fully offline, show no ads, and keep your
            saves on your phone. Made by {siteConfig.organizationName}.
          </p>
          <a
            href="#studio"
            className="hidden flex-col items-center gap-2 self-center text-[12px] text-[var(--muted)] lg:col-span-2 lg:col-start-6 lg:flex"
          >
            <span>Scroll</span>
            <span className="relative block h-10 w-px overflow-hidden bg-[var(--line)]">
              <span className="scroll-cue-line absolute inset-0 bg-[var(--ink)]" />
            </span>
          </a>
          <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:col-start-8 lg:justify-end">
            <Magnetic>
              <Link href="/games/vault-ghost" className="btn btn-primary">
                <RollLabel>Play Vault Ghost</RollLabel>
              </Link>
            </Magnetic>
            <Magnetic>
              <Link href="/apps" className="btn btn-ghost">
                <RollLabel>All releases</RollLabel>
              </Link>
            </Magnetic>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
