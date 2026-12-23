"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { ArrowUpRight, Download } from "lucide-react";
import { CopyChecksumButton } from "@/components/CopyChecksumButton";
import { StatusText, getAppDestination, getAppWorld } from "@/components/ui";
import { ZENKAI_CATALOG, type AppCategory } from "@/data/catalog";
import { cn } from "@/lib/utils";

type FilterOption = "All" | AppCategory;

const FILTER_OPTIONS: readonly FilterOption[] = ["All", "Games", "Reading"];
const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const PREVIEW_W = 340;

// release list: hovering a row floods it with the app's colour while its key art trails the cursor
export function CatalogDirectory() {
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>("All");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [flipLeft, setFlipLeft] = useState(false);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 300, damping: 30, mass: 0.5 });
  const springY = useSpring(pointerY, { stiffness: 300, damping: 30, mass: 0.5 });
  const velocityX = useVelocity(springX);
  const tilt = useSpring(useTransform(velocityX, [-2000, 0, 2000], [-14, 0, 14], { clamp: true }), {
    stiffness: 200,
    damping: 24,
  });

  const visibleApps = useMemo(
    () => (selectedFilter === "All" ? ZENKAI_CATALOG : ZENKAI_CATALOG.filter((app) => app.category === selectedFilter)),
    [selectedFilter]
  );

  const categoryCounts = useMemo(
    () => ({
      All: ZENKAI_CATALOG.length,
      Games: ZENKAI_CATALOG.filter((a) => a.category === "Games").length,
      Reading: ZENKAI_CATALOG.filter((a) => a.category === "Reading").length,
    }),
    []
  );

  const handlePointerMove = (event: React.PointerEvent<HTMLUListElement>) => {
    if (event.pointerType !== "mouse") {
      return;
    }
    pointerX.set(event.clientX);
    pointerY.set(event.clientY);
    setFlipLeft(event.clientX > window.innerWidth - PREVIEW_W - 80);
  };

  const hoveredApp = ZENKAI_CATALOG.find((app) => app.id === hoveredId) ?? null;
  const released = ZENKAI_CATALOG.filter((app) => app.status === "Released");

  return (
    <div>
      <div role="tablist" aria-label="Filter catalog by category" className="flex flex-wrap items-baseline gap-x-8 gap-y-2">
        {FILTER_OPTIONS.map((option) => {
          const active = selectedFilter === option;
          return (
            <button
              key={option}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedFilter(option)}
              className={cn(
                "relative inline-flex min-h-11 items-baseline gap-1.5 text-[18px] font-medium transition-colors",
                active ? "text-[var(--ink)]" : "text-[var(--faint)] hover:text-[var(--ink)]"
              )}
            >
              {option}
              <sup className="tabular-nums text-[11px]">{categoryCounts[option]}</sup>
              {active && (
                <motion.span
                  layoutId="catalog-filter-line"
                  transition={{ type: "spring", duration: 0.5, bounce: 0 }}
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1.5 h-px bg-[var(--ink)]"
                />
              )}
            </button>
          );
        })}
        <p role="status" aria-live="polite" className="ml-auto text-[13px] text-[var(--muted)] tabular-nums">
          {visibleApps.length} of {ZENKAI_CATALOG.length}
        </p>
      </div>

      <div className="mt-8 hidden grid-cols-12 gap-6 border-b border-[var(--line)] px-4 pb-3 text-[12px] text-[var(--faint)] lg:grid">
        <span className="col-span-1">No.</span>
        <span className="col-span-5">Title</span>
        <span className="col-span-2">Type</span>
        <span className="col-span-3">Package</span>
        <span className="col-span-1 text-right">Version</span>
      </div>

      <ul
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setHoveredId(null)}
        className="border-t border-[var(--line)] lg:border-t-0"
      >
        <AnimatePresence initial={false}>
          {visibleApps.map((app) => {
            const world = getAppWorld(app.id);
            const number = ZENKAI_CATALOG.indexOf(app) + 1;
            return (
              <motion.li
                key={app.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, ease: EASE_EXPO }}
                onPointerEnter={() => setHoveredId(app.id)}
                className="border-b border-[var(--line)]"
              >
                <Link
                  href={getAppDestination(app)}
                  className="group relative isolate grid w-full grid-cols-1 items-baseline gap-2 overflow-hidden px-1 py-7 text-left transition-colors duration-500 hover:text-[#0A0B0E] focus-visible:text-[#0A0B0E] lg:grid-cols-12 lg:gap-6 lg:px-4 lg:py-9"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 origin-bottom scale-y-0 transition-transform duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100"
                    style={{ backgroundColor: world.accent }}
                  />
                  <span className="index-label transition-colors duration-500 group-hover:text-[#0A0B0E]/60 lg:col-span-1">
                    0{number}
                  </span>
                  <span className="type-poster text-[clamp(2.75rem,6.5vw,6.25rem)] text-[var(--ink)] transition-[color,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-4 group-hover:text-[#0A0B0E] group-focus-visible:text-[#0A0B0E] lg:col-span-5">
                    {app.name}
                  </span>
                  <span
                    className="text-[14px] transition-colors duration-500 group-hover:!text-[#0A0B0E] lg:col-span-2"
                    style={{ color: world.accent }}
                  >
                    {world.kind}
                  </span>
                  <code className="code-token text-[13px] text-[var(--muted)] transition-colors duration-500 group-hover:text-[#0A0B0E]/70 lg:col-span-3">
                    {app.packageId}
                  </code>
                  <span className="flex items-center justify-between gap-3 text-[13px] text-[var(--muted)] transition-colors duration-500 group-hover:text-[#0A0B0E] lg:col-span-1 lg:justify-end">
                    <StatusText status={app.status} className="lg:hidden" />
                    <span className="hidden lg:inline">v{app.version}</span>
                    <ArrowUpRight
                      size={22}
                      aria-hidden="true"
                      className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 lg:hidden"
                    />
                  </span>
                </Link>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>

      <motion.div
        aria-hidden="true"
        style={{ x: springX, y: springY }}
        className="pointer-events-none fixed top-0 left-0 z-30 hidden [@media(hover:hover)_and_(pointer:fine)]:block"
      >
        <AnimatePresence>
          {hoveredApp?.featureGraphic && (
            <motion.div
              key={hoveredApp.id}
              style={{ rotate: tilt, width: PREVIEW_W }}
              initial={{ opacity: 0, scale: 0.6, clipPath: "inset(50% 50% 50% 50% round 18px)" }}
              animate={{ opacity: 1, scale: 1, clipPath: "inset(0% 0% 0% 0% round 18px)" }}
              exit={{ opacity: 0, scale: 0.8, clipPath: "inset(20% 20% 20% 20% round 18px)" }}
              transition={{ duration: 0.5, ease: EASE_EXPO }}
              className={cn(
                "absolute -top-[95px] aspect-[1024/500] overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,0.75)]",
                flipLeft ? "right-10" : "left-10"
              )}
            >
              <Image src={hoveredApp.featureGraphic} alt="" fill sizes={`${PREVIEW_W}px`} className="object-cover" />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-[linear-gradient(0deg,rgba(0,0,0,0.75),transparent)] px-4 pt-8 pb-3 text-[12px] font-semibold text-white">
                <span>{hoveredApp.name}</span>
                <span>View</span>
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <section id="downloads" aria-labelledby="downloads-title" className="mt-28 scroll-mt-28">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="downloads-title" className="type-head text-[var(--ink)]">
              Downloads
            </h2>
            <p className="mt-5 max-w-[36ch] text-[16px] leading-relaxed text-[var(--muted)]">
              Every release, straight from this site or from Uptodown. Same signed build
              either way.
            </p>
          </div>
          <ul className="border-t border-[var(--line)] lg:col-span-8">
            {released.map((app) => (
              <li
                key={app.id}
                className="grid grid-cols-1 gap-4 border-b border-[var(--line)] py-6 transition-colors duration-300 hover:bg-[rgba(245,244,239,0.02)] sm:grid-cols-12 sm:items-center"
              >
                <Link href={getAppDestination(app)} className="group flex items-center gap-4 sm:col-span-5">
                  {app.icon && (
                    <Image
                      src={app.icon}
                      alt=""
                      width={48}
                      height={48}
                      className="h-12 w-12 rounded-[13px] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
                    />
                  )}
                  <span>
                    <span className="link-draw block text-[16px] font-semibold text-[var(--ink)]">{app.name}</span>
                    <span className="block text-[13px] text-[var(--muted)]">
                      v{app.version}, {app.apkSize}, {app.platform}
                    </span>
                  </span>
                </Link>
                <div className="min-w-0 sm:col-span-4">
                  {app.fileSha256 ? (
                    <>
                      <p className="text-[12px] text-[var(--faint)]">APK file SHA-256</p>
                      <div className="mt-1 flex items-center gap-2">
                        <code className="code-token block truncate text-[12px] text-[var(--muted)]" title={app.fileSha256}>
                          {app.fileSha256}
                        </code>
                        <CopyChecksumButton value={app.fileSha256} />
                      </div>
                    </>
                  ) : (
                    <p className="text-[13px] text-[var(--muted)]">Available on Uptodown</p>
                  )}
                </div>
                <div className="flex flex-wrap gap-2 sm:col-span-3 sm:justify-end">
                  {app.apkDownloadUrl && (
                    <a href={app.apkDownloadUrl} download className="btn btn-light btn-sm">
                      <Download size={15} aria-hidden="true" />
                      <span>APK</span>
                    </a>
                  )}
                  {app.uptodownUrl && (
                    <a
                      href={app.uptodownUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost btn-sm"
                    >
                      <span>Uptodown</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
