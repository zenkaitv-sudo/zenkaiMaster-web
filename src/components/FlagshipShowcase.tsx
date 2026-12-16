"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CheckCircle2, Clock3, Download } from "lucide-react";
import { MangaReaderStage } from "@/components/MangaReaderStage";
import { StackOrStopStage } from "@/components/StackOrStopStage";
import { VaultGhostTacticalStage } from "@/components/VaultGhostTacticalStage";
import { ZENKAI_CATALOG, type ZenkaiApp } from "@/data/catalog";
import { cn } from "@/lib/utils";

interface ShowcaseMetrics {
  readonly scaleLabel: string;
  readonly scaleValue: string;
  readonly sizeLabel: string;
  readonly sizeValue: string;
}

const APP_METRICS: Record<string, ShowcaseMetrics> = {
  "vault-ghost": {
    scaleLabel: "Campaign scale",
    scaleValue: "100 stages",
    sizeLabel: "APK footprint",
    sizeValue: "542 KB",
  },
  "stack-or-stop": {
    scaleLabel: "World variety",
    scaleValue: "26 themes",
    sizeLabel: "APK footprint",
    sizeValue: "2.8 MB",
  },
  manga: {
    scaleLabel: "Providers",
    scaleValue: "Dual source",
    sizeLabel: "Build stage",
    sizeValue: "v1.0 Dev",
  },
};

// interactive three-app toggle pairing studio specs and apk links with custom canvas visualizers
export function FlagshipShowcase() {
  const [activeId, setActiveId] = useState<string>(ZENKAI_CATALOG[0].id);
  const prefersReduced = useReducedMotion();

  const activeApp: ZenkaiApp =
    ZENKAI_CATALOG.find((item) => item.id === activeId) ?? ZENKAI_CATALOG[0];
  const metrics = APP_METRICS[activeApp.id] ?? APP_METRICS["vault-ghost"];
  const isReleased = activeApp.status === "Released";
  const inspectHref = activeApp.detailRoute ?? `/apps?inspect=${encodeURIComponent(activeApp.id)}`;

  const renderStage = (id: string) => {
    if (id === "stack-or-stop") {
      return <StackOrStopStage />;
    }
    if (id === "manga") {
      return <MangaReaderStage />;
    }
    return <VaultGhostTacticalStage />;
  };

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Toggle studio release showcase"
          className="flex flex-wrap gap-2"
        >
          {ZENKAI_CATALOG.map((app) => {
            const active = app.id === activeId;
            return (
              <button
                key={app.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveId(app.id)}
                className={cn(
                  "press-target relative inline-flex min-h-12 items-center gap-3 rounded-[2px] px-4 py-2 text-[15px] font-semibold transition-colors",
                  active
                    ? "text-[var(--bg)]"
                    : "bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--ink)]"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="showcase-app-pill"
                    transition={{ type: "spring", duration: 0.28, bounce: 0 }}
                    className="absolute inset-0 rounded-[2px] bg-[var(--ink)]"
                    aria-hidden="true"
                  />
                )}
                {app.icon && (
                  <Image
                    src={app.icon}
                    alt=""
                    width={24}
                    height={24}
                    className="relative z-10 h-6 w-6 shrink-0 rounded-[4px] object-cover"
                  />
                )}
                <span className="relative z-10">{app.name}</span>
              </button>
            );
          })}
        </div>

        <Link
          href="/apps"
          className="editorial-link inline-flex min-h-11 items-center text-[15px] font-semibold text-[var(--ink)]"
        >
          Get apps directory
        </Link>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeApp.id}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0.4, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 1 } : { opacity: 0.4, y: -8 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-12"
        >
          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-4">
              {activeApp.icon && (
                <Image
                  src={activeApp.icon}
                  alt={`${activeApp.name} application icon`}
                  width={56}
                  height={56}
                  className="h-14 w-14 shrink-0 rounded-[8px] object-cover"
                />
              )}
              <div>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-[2px] px-2.5 py-0.5 text-[12px] font-semibold",
                    isReleased
                      ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                      : "bg-[var(--bg)] text-[var(--muted)]"
                  )}
                >
                  {isReleased ? (
                    <CheckCircle2 size={13} aria-hidden="true" />
                  ) : (
                    <Clock3 size={13} aria-hidden="true" />
                  )}
                  <span>
                    {activeApp.status} v{activeApp.version}
                  </span>
                </span>
                <p className="mt-1 text-[14px] text-[var(--muted)]">
                  <code className="code-token">{activeApp.packageId}</code>
                </p>
              </div>
            </div>

            <h2 className="type-head mt-5 font-semibold text-[var(--ink)]">
              {activeApp.name}
            </h2>

            <p className="editorial-prose mt-4 text-[18px] leading-relaxed text-[var(--ink)]">
              {activeApp.summary}
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-6">
              <div>
                <dt className="text-[13px] text-[var(--muted)]">{metrics.scaleLabel}</dt>
                <dd className="editorial-heading mt-1 tabular-nums text-2xl font-semibold text-[var(--ink)]">
                  {metrics.scaleValue}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] text-[var(--muted)]">{metrics.sizeLabel}</dt>
                <dd className="editorial-heading mt-1 tabular-nums text-2xl font-semibold text-[var(--ink)]">
                  {metrics.sizeValue}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] text-[var(--muted)]">Target Android</dt>
                <dd className="mt-1 text-[16px] font-semibold text-[var(--ink)]">
                  {activeApp.sdkRange}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] text-[var(--muted)]">Permission scope</dt>
                <dd className="mt-1">
                  <code className="code-token text-[15px] font-semibold text-[var(--accent-text)]">
                    {activeApp.permissions[0]?.replace("android.permission.", "") ?? "Local"} only
                  </code>
                </dd>
              </div>
            </dl>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href={inspectHref}
                className="press-target inline-flex min-h-12 items-center rounded-[2px] bg-[var(--ink)] px-6 py-3 text-[15px] font-semibold text-[var(--bg)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
              >
                {activeApp.detailRoute
                  ? "Open Vault Ghost & screenshots"
                  : `Inspect ${activeApp.name} & ${activeApp.screenshots.length} screenshots`}
              </Link>
              {activeApp.apkDownloadUrl && (
                <a
                  href={activeApp.apkDownloadUrl}
                  download
                  className="editorial-link inline-flex min-h-11 items-center gap-1.5 px-1 text-[15px] font-semibold text-[var(--ink)]"
                >
                  <Download size={15} aria-hidden="true" />
                  <span>Download APK ({activeApp.apkSize})</span>
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">{renderStage(activeApp.id)}</div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
