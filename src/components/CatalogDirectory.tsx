"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import { CheckCircle2, Clock3, Download, ExternalLink, X } from "lucide-react";
import { CopyChecksumButton } from "@/components/CopyChecksumButton";
import { EditorialRevealRow } from "@/components/ScrollPrimitives";
import { ZENKAI_CATALOG, type AppCategory, type ZenkaiApp } from "@/data/catalog";
import { cn } from "@/lib/utils";

type FilterOption = "All" | AppCategory;

const FILTER_OPTIONS: readonly FilterOption[] = ["All", "Games", "Reading"];

// filterable directory showing app metadata and revealing screenshots only on explicit click
export function CatalogDirectory() {
  const searchParams = useSearchParams();
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>("All");
  const [manualApp, setManualApp] = useState<ZenkaiApp | null>(null);
  const [dismissedQuery, setDismissedQuery] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const pointerDownOutsideRef = useRef(false);

  const inspectParam = searchParams.get("inspect");
  const queryApp = useMemo(() => {
    if (!inspectParam || dismissedQuery === inspectParam) {
      return null;
    }
    return ZENKAI_CATALOG.find((item) => item.id === inspectParam && !item.detailRoute) ?? null;
  }, [inspectParam, dismissedQuery]);

  const inspectedApp = manualApp ?? queryApp;

  const visibleApps = useMemo(() => {
    if (selectedFilter === "All") {
      return ZENKAI_CATALOG;
    }
    return ZENKAI_CATALOG.filter((app) => app.category === selectedFilter);
  }, [selectedFilter]);

  const categoryCounts = useMemo(() => {
    return {
      All: ZENKAI_CATALOG.length,
      Games: ZENKAI_CATALOG.filter((a) => a.category === "Games").length,
      Reading: ZENKAI_CATALOG.filter((a) => a.category === "Reading").length,
    };
  }, []);

  const openInspectDialog = useCallback((app: ZenkaiApp) => {
    setManualApp(app);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  const closeInspectDialog = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
    setManualApp(null);
    if (inspectParam) {
      setDismissedQuery(inspectParam);
    }
  }, [inspectParam]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && inspectedApp && !dialog.open) {
      dialog.showModal();
    }
  }, [inspectedApp]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    const handleNativeClose = () => {
      dialog.returnValue = "";
      setManualApp(null);
      if (inspectParam) {
        setDismissedQuery(inspectParam);
      }
    };
    dialog.addEventListener("close", handleNativeClose);
    return () => dialog.removeEventListener("close", handleNativeClose);
  }, [inspectParam]);

  const isOutsideDialog = (event: React.PointerEvent<HTMLDialogElement>, dialog: HTMLDialogElement) => {
    const rect = dialog.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 pb-2">
        <div role="tablist" aria-label="Filter catalog by category" className="flex flex-wrap gap-2">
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
                  "press-target relative inline-flex min-h-11 items-center gap-2 rounded-[2px] px-4 py-2 text-[15px] font-semibold transition-colors",
                  active
                    ? "text-[var(--bg)]"
                    : "bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-strong)]"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="catalog-filter-pill"
                    transition={{ type: "spring", duration: 0.25, bounce: 0 }}
                    className="absolute inset-0 rounded-[2px] bg-[var(--ink)]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{option}</span>
                <span
                  className={cn(
                    "relative z-10 tabular-nums text-[13px]",
                    active ? "text-[var(--bg)]/80" : "text-[var(--muted)]"
                  )}
                >
                  {categoryCounts[option]}
                </span>
              </button>
            );
          })}
        </div>

        <p role="status" aria-live="polite" className="tabular-nums text-[15px] text-[var(--muted)]">
          Showing {visibleApps.length} of {ZENKAI_CATALOG.length} studio projects
        </p>
      </div>

      <div className="mt-10 flex flex-col gap-10">
        {visibleApps.map((app, index) => {
          const isReleased = app.status === "Released";
          return (
            <EditorialRevealRow key={app.id} delay={index * 0.05}>
              <article className="grid grid-cols-1 gap-8 bg-[var(--surface)] p-6 sm:p-8 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-4">
                    {app.icon && (
                      <Image
                        src={app.icon}
                        alt={`${app.name} application icon`}
                        width={64}
                        height={64}
                        className="h-16 w-16 shrink-0 rounded-[4px] object-cover"
                      />
                    )}
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h2 className="editorial-heading text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-3xl">
                          {app.name}
                        </h2>
                        <span
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-[2px] px-2.5 py-1 text-[13px] font-semibold",
                            isReleased
                              ? "bg-[var(--ink)] text-[var(--bg)]"
                              : "bg-[var(--bg)] text-[var(--muted)]"
                          )}
                        >
                          {isReleased ? (
                            <CheckCircle2 size={14} aria-hidden="true" />
                          ) : (
                            <Clock3 size={14} aria-hidden="true" />
                          )}
                          <span>{app.status}</span>
                        </span>
                      </div>
                      <p className="mt-1 text-[16px] text-[var(--muted)]">{app.subtitle}</p>
                    </div>
                  </div>

                  <p className="editorial-prose mt-5 text-[16px] leading-relaxed text-[var(--ink)]">
                    {app.summary}
                  </p>

                  <ul className="mt-5 space-y-2 text-[15px] text-[var(--muted)]">
                    {app.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-text)]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    {app.detailRoute ? (
                      <Link
                        href={app.detailRoute}
                        className="press-target inline-flex min-h-11 items-center rounded-[2px] bg-[var(--accent)] px-5 py-2.5 text-[15px] font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
                      >
                        Open {app.name} &amp; screenshots
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openInspectDialog(app)}
                        className="press-target inline-flex min-h-11 items-center rounded-[2px] bg-[var(--ink)] px-5 py-2.5 text-[15px] font-semibold text-[var(--bg)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                      >
                        {app.screenshots.length > 0
                          ? `View ${app.name} screenshots & specs`
                          : `Inspect ${app.name} specs`}
                      </button>
                    )}

                    {app.apkDownloadUrl && (
                      <a
                        href={app.apkDownloadUrl}
                        download
                        className="press-target inline-flex min-h-11 items-center gap-2 rounded-[2px] bg-[var(--accent)] px-5 py-2.5 text-[15px] font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
                      >
                        <Download size={15} aria-hidden="true" />
                        <span>Download APK{app.apkSize ? ` (${app.apkSize})` : ""}</span>
                      </a>
                    )}

                    {app.uptodownUrl && (
                      <a
                        href={app.uptodownUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link inline-flex min-h-11 items-center gap-1.5 px-1 text-[15px] font-semibold text-[var(--ink)]"
                      >
                        <span>Open Uptodown listing</span>
                        <ExternalLink size={15} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <dl className="grid grid-cols-1 gap-4 bg-[var(--bg)] p-5 sm:grid-cols-2">
                    <div>
                      <dt className="text-[13px] font-medium text-[var(--muted)]">Package ID</dt>
                      <dd className="mt-1">
                        <code className="code-token text-[14px] text-[var(--ink)]">{app.packageId}</code>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[13px] font-medium text-[var(--muted)]">Version</dt>
                      <dd className="mt-1">
                        <code className="code-token tabular-nums text-[14px] text-[var(--ink)]">
                          {app.version}
                        </code>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[13px] font-medium text-[var(--muted)]">Platform</dt>
                      <dd className="mt-1 text-[15px] font-medium text-[var(--ink)]">{app.platform}</dd>
                    </div>
                    <div>
                      <dt className="text-[13px] font-medium text-[var(--muted)]">Target SDK</dt>
                      <dd className="mt-1">
                        <code className="code-token text-[14px] text-[var(--ink)]">{app.sdkRange}</code>
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-[13px] font-medium text-[var(--muted)]">Privacy baseline</dt>
                      <dd className="mt-1 text-[14px] leading-relaxed text-[var(--muted)]">
                        {app.privacySummary}
                      </dd>
                    </div>
                  </dl>
                </div>
              </article>
            </EditorialRevealRow>
          );
        })}
      </div>

      <dialog
        ref={dialogRef}
        data-lenis-prevent
        aria-labelledby="catalog-dialog-title"
        onPointerDown={(event) => {
          const dialog = dialogRef.current;
          if (!dialog) {
            return;
          }
          pointerDownOutsideRef.current = isOutsideDialog(event, dialog);
        }}
        onPointerUp={(event) => {
          const dialog = dialogRef.current;
          if (!dialog) {
            return;
          }
          if (pointerDownOutsideRef.current && isOutsideDialog(event, dialog)) {
            closeInspectDialog();
          }
          pointerDownOutsideRef.current = false;
        }}
        className="m-auto max-h-[90dvh] w-[min(94vw,48rem)] overflow-y-auto overscroll-contain rounded-[4px] bg-[var(--surface)] p-6 text-[var(--ink)] sm:p-8"
      >
        {inspectedApp && (
          <div className="flex flex-col gap-6">
            <div className="flex items-start justify-between gap-4 pb-2">
              <div>
                <h2 id="catalog-dialog-title" className="editorial-heading text-2xl font-semibold">
                  {inspectedApp.name}
                </h2>
                <p className="mt-1 text-[15px] text-[var(--muted)]">
                  {inspectedApp.subtitle} ({inspectedApp.status})
                </p>
              </div>
              <button
                type="button"
                onClick={closeInspectDialog}
                aria-label="Close application specification dialog"
                className="press-target inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg)]"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <p className="text-[16px] leading-relaxed text-[var(--ink)]">{inspectedApp.summary}</p>

            <div className="bg-[var(--bg)] p-5">
              <h3 className="editorial-heading text-base font-semibold text-[var(--ink)]">
                Technical metadata and permissions
              </h3>
              <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <dt className="text-[13px] text-[var(--muted)]">Identifier</dt>
                  <dd className="mt-1">
                    <code className="code-token text-[14px]">{inspectedApp.packageId}</code>
                  </dd>
                </div>
                <div>
                  <dt className="text-[13px] text-[var(--muted)]">Build status</dt>
                  <dd className="mt-1 text-[15px] font-medium">
                    {inspectedApp.status === "Released"
                      ? `Released v${inspectedApp.version} (${inspectedApp.apkSize ?? inspectedApp.platform})`
                      : `${inspectedApp.status} (no public APK download yet)`}
                  </dd>
                </div>
                {inspectedApp.sha256 && (
                  <div className="sm:col-span-2">
                    <dt className="text-[13px] text-[var(--muted)]">APK SHA-256 fingerprint</dt>
                    <dd className="mt-1.5 flex flex-wrap items-center gap-3">
                      <code className="code-token break-all text-[13px] text-[var(--ink)]">
                        {inspectedApp.sha256}
                      </code>
                      <CopyChecksumButton value={inspectedApp.sha256} />
                    </dd>
                  </div>
                )}
                <div className="sm:col-span-2">
                  <dt className="text-[13px] text-[var(--muted)]">Declared permissions</dt>
                  <dd className="mt-1.5 flex flex-wrap gap-2">
                    {inspectedApp.permissions.map((perm) => (
                      <code
                        key={perm}
                        className="code-token rounded-[2px] bg-[var(--surface)] px-2.5 py-1 text-[13px] text-[var(--ink)]"
                      >
                        {perm}
                      </code>
                    ))}
                  </dd>
                </div>
              </dl>

              {(inspectedApp.apkDownloadUrl || inspectedApp.uptodownUrl) && (
                <div className="mt-5 flex flex-wrap items-center gap-4">
                  {inspectedApp.apkDownloadUrl && (
                    <a
                      href={inspectedApp.apkDownloadUrl}
                      download
                      className="press-target inline-flex min-h-11 items-center gap-2 rounded-[2px] bg-[var(--accent)] px-5 py-2.5 text-[14px] font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
                    >
                      <Download size={15} aria-hidden="true" />
                      <span>
                        Download APK{inspectedApp.apkSize ? ` (${inspectedApp.apkSize})` : ""}
                      </span>
                    </a>
                  )}
                  {inspectedApp.uptodownUrl && (
                    <a
                      href={inspectedApp.uptodownUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link inline-flex min-h-11 items-center gap-1.5 px-1 text-[14px] font-semibold text-[var(--ink)]"
                    >
                      <span>Open Uptodown listing</span>
                      <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>

            {inspectedApp.screenshots.length > 0 && (
              <div>
                <h3 className="editorial-heading text-base font-semibold text-[var(--ink)]">
                  Captured device screens ({inspectedApp.screenshots.length})
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {inspectedApp.screenshots.map((shot) => (
                    <figure key={shot.src} className="flex flex-col gap-2">
                      <div
                        className="relative overflow-hidden rounded-[2px] bg-[#070A10]"
                        style={{ aspectRatio: `${shot.width} / ${shot.height}` }}
                      >
                        <Image
                          src={shot.src}
                          alt={shot.alt}
                          fill
                          sizes="(max-width: 640px) 44vw, 18vw"
                          className="object-cover"
                        />
                      </div>
                      <figcaption className="text-[13px] leading-snug text-[var(--muted)]">
                        {shot.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </dialog>
    </div>
  );
}
