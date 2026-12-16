"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, CheckCircle2, Clock3, Download } from "lucide-react";
import { ZENKAI_CATALOG, type ZenkaiApp } from "@/data/catalog";
import { cn } from "@/lib/utils";

// interactive editorial project list pairing row focus dimming with a pinned artwork preview stage
export function CatalogHoverIndex() {
  const [activeAppId, setActiveAppId] = useState<string>(ZENKAI_CATALOG[0].id);
  const prefersReduced = useReducedMotion();

  const activeApp: ZenkaiApp =
    ZENKAI_CATALOG.find((item) => item.id === activeAppId) ?? ZENKAI_CATALOG[0];

  const getAppDestination = (app: ZenkaiApp) => {
    if (app.detailRoute) {
      return app.detailRoute;
    }
    return `/apps?inspect=${encodeURIComponent(app.id)}`;
  };

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
      <ul className="flex flex-col lg:col-span-7">
        {ZENKAI_CATALOG.map((app) => {
          const isActive = app.id === activeAppId;
          const isReleased = app.status === "Released";
          return (
            <li
              key={app.id}
              onMouseEnter={() => setActiveAppId(app.id)}
              className="transition-opacity duration-200"
              style={{ opacity: isActive ? 1 : 0.45 }}
            >
              <Link
                href={getAppDestination(app)}
                onFocus={() => setActiveAppId(app.id)}
                className="group flex flex-col gap-3 py-6 text-left outline-none sm:flex-row sm:items-baseline sm:justify-between sm:py-7"
              >
                <div className="flex flex-col gap-1">
                  <div className="flex flex-wrap items-baseline gap-3">
                    <span className="editorial-heading text-[clamp(1.75rem,3vw,2.75rem)] font-semibold tracking-[-0.025em] text-[var(--ink)] transition-transform duration-200 group-hover:translate-x-2">
                      {app.name}
                    </span>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-[2px] px-2.5 py-0.5 text-[12px] font-semibold",
                        isReleased
                          ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                          : "bg-[var(--surface)] text-[var(--muted)]"
                      )}
                    >
                      {isReleased ? (
                        <CheckCircle2 size={13} aria-hidden="true" />
                      ) : (
                        <Clock3 size={13} aria-hidden="true" />
                      )}
                      <span>{app.status}</span>
                    </span>
                  </div>
                  <p className="text-[15px] text-[var(--muted)]">
                    {app.subtitle} / {app.platform}
                  </p>
                </div>

                <div className="flex items-center gap-3 sm:shrink-0">
                  <code className="code-token text-[13px] text-[var(--muted)]">
                    {app.packageId}
                  </code>
                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                    className="text-[var(--accent-text)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="lg:sticky lg:top-24 lg:col-span-5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeApp.id}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0.5, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 1 } : { opacity: 0.5, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="bg-[var(--surface)] p-6 sm:p-8"
          >
            {activeApp.featureGraphic ? (
              <div className="mb-6 overflow-hidden rounded-[2px] bg-[#070A10]">
                <Image
                  src={activeApp.featureGraphic}
                  alt={`${activeApp.name} promotional artwork`}
                  width={1024}
                  height={500}
                  sizes="(max-width: 1024px) 90vw, 38vw"
                  className="h-auto w-full object-cover"
                />
              </div>
            ) : (
              <div className="mb-6 bg-[#070A10] p-6">
                <p className="text-[13px] text-[var(--muted)]">Architecture preview</p>
                <p className="editorial-heading mt-2 text-2xl font-semibold text-[var(--ink)]">
                  {activeApp.name}
                </p>
                <code className="code-token mt-2 inline-block text-[13px] text-[var(--accent-text)]">
                  {activeApp.packageId}
                </code>
              </div>
            )}

            <div className="flex items-center gap-3.5">
              {activeApp.icon && (
                <Image
                  src={activeApp.icon}
                  alt={`${activeApp.name} icon`}
                  width={48}
                  height={48}
                  className="h-12 w-12 shrink-0 rounded-[4px] object-cover"
                />
              )}
              <div>
                <h3 className="editorial-heading text-xl font-semibold text-[var(--ink)]">
                  {activeApp.name}
                </h3>
                <p className="text-[14px] text-[var(--muted)]">
                  {activeApp.category} / {activeApp.sdkRange}
                </p>
              </div>
            </div>

            <p className="mt-4 text-[15px] leading-relaxed text-[var(--muted)]">
              {activeApp.summary}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href={getAppDestination(activeApp)}
                className="press-target inline-flex min-h-11 items-center gap-2 rounded-[2px] bg-[var(--ink)] px-5 py-2.5 text-[14px] font-semibold text-[var(--bg)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
              >
                <span>
                  {activeApp.detailRoute
                    ? "Open game & 6 screenshots"
                    : activeApp.screenshots.length > 0
                      ? "Inspect details & screenshots"
                      : "Inspect specifications"}
                </span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
              {activeApp.apkDownloadUrl && (
                <a
                  href={activeApp.apkDownloadUrl}
                  download
                  className="press-target inline-flex min-h-11 items-center gap-2 rounded-[2px] bg-[var(--accent)] px-4 py-2.5 text-[14px] font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
                >
                  <Download size={15} aria-hidden="true" />
                  <span>Get APK{activeApp.apkSize ? ` (${activeApp.apkSize})` : ""}</span>
                </a>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
