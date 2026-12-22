"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight, Download, ExternalLink, Play, X } from "lucide-react";
import { CopyChecksumButton } from "@/components/CopyChecksumButton";
import { RollLabel, StatusText, getAppWorld } from "@/components/ui";
import { ZENKAI_CATALOG, type AppCategory, type ZenkaiApp } from "@/data/catalog";
import { cn } from "@/lib/utils";

type FilterOption = "All" | AppCategory;

const FILTER_OPTIONS: readonly FilterOption[] = ["All", "Games", "Reading"];
const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

// release list with a cursor-following art preview; non-page releases open a spec dialog
export function CatalogDirectory() {
  const searchParams = useSearchParams();
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>("All");
  const [manualApp, setManualApp] = useState<ZenkaiApp | null>(null);
  const [dismissedQuery, setDismissedQuery] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const pointerDownOutsideRef = useRef(false);

  const previewX = useMotionValue(0);
  const previewY = useMotionValue(0);
  const springX = useSpring(previewX, { stiffness: 260, damping: 28, mass: 0.6 });
  const springY = useSpring(previewY, { stiffness: 260, damping: 28, mass: 0.6 });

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

  const categoryCounts = useMemo(
    () => ({
      All: ZENKAI_CATALOG.length,
      Games: ZENKAI_CATALOG.filter((a) => a.category === "Games").length,
      Reading: ZENKAI_CATALOG.filter((a) => a.category === "Reading").length,
    }),
    []
  );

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

  const handleListPointerMove = (event: React.PointerEvent<HTMLUListElement>) => {
    if (event.pointerType !== "mouse") {
      return;
    }
    previewX.set(event.clientX);
    previewY.set(event.clientY);
  };

  const hoveredApp = ZENKAI_CATALOG.find((app) => app.id === hoveredId) ?? null;
  const downloadable = ZENKAI_CATALOG.filter((app) => app.apkDownloadUrl);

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

      <div className="mt-8 hidden grid-cols-12 gap-6 border-b border-[var(--line)] pb-3 text-[12px] text-[var(--faint)] lg:grid">
        <span className="col-span-1">No.</span>
        <span className="col-span-5">Title</span>
        <span className="col-span-2">Type</span>
        <span className="col-span-3">Package</span>
        <span className="col-span-1 text-right">Status</span>
      </div>

      <ul
        onPointerMove={handleListPointerMove}
        onPointerLeave={() => setHoveredId(null)}
        className="border-t border-[var(--line)] lg:border-t-0"
      >
        <AnimatePresence initial={false}>
          {visibleApps.map((app) => {
            const world = getAppWorld(app.id);
            const number = ZENKAI_CATALOG.indexOf(app) + 1;
            const rowContent = (
              <>
                <span className="index-label lg:col-span-1">0{number}</span>
                <span className="type-poster text-[clamp(2.75rem,6.5vw,6.25rem)] text-[var(--ink)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-4 lg:col-span-5">
                  {app.name.replace(/\s*\(.*\)$/, "")}
                </span>
                <span className="text-[14px] lg:col-span-2" style={{ color: world.accent }}>
                  {world.kind}
                </span>
                <code className="code-token text-[13px] text-[var(--muted)] lg:col-span-3">{app.packageId}</code>
                <span className="flex items-center justify-between gap-3 text-[13px] text-[var(--muted)] lg:col-span-1 lg:justify-end">
                  <StatusText status={app.status} className="lg:hidden" />
                  <span className="hidden lg:inline">
                    {app.status === "Released" ? `v${app.version}` : app.status === "Coming Soon" ? "Soon" : "In dev"}
                  </span>
                  <ArrowUpRight
                    size={20}
                    aria-hidden="true"
                    className="text-[var(--ink)] transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 lg:hidden"
                  />
                </span>
              </>
            );
            const rowClass =
              "group grid w-full grid-cols-1 items-baseline gap-2 py-7 text-left lg:grid-cols-12 lg:gap-6 lg:py-9";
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
                {app.detailRoute ? (
                  <Link href={app.detailRoute} data-cursor="Open" className={rowClass}>
                    {rowContent}
                  </Link>
                ) : (
                  <button type="button" onClick={() => openInspectDialog(app)} data-cursor="View" className={rowClass}>
                    {rowContent}
                  </button>
                )}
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
              initial={{ opacity: 0, scale: 0.7, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: -3 }}
              exit={{ opacity: 0, scale: 0.85, rotate: 0 }}
              transition={{ duration: 0.45, ease: EASE_EXPO }}
              className="absolute -top-[110px] left-10 aspect-[1024/500] w-[340px] overflow-hidden rounded-xl shadow-[0_40px_80px_-20px_rgba(0,0,0,0.9)] ring-1 ring-[rgba(255,255,255,0.1)]"
            >
              <Image src={hoveredApp.featureGraphic} alt="" fill sizes="340px" className="object-cover" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <section aria-labelledby="downloads-title" className="mt-28">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="downloads-title" className="type-head text-[var(--ink)]">
              Downloads
            </h2>
            <p className="mt-5 max-w-[36ch] text-[16px] leading-relaxed text-[var(--muted)]">
              Signed release builds hosted here. Builds still in development never
              appear in this list.
            </p>
          </div>
          <ul className="border-t border-[var(--line)] lg:col-span-8">
            {downloadable.map((app) => (
              <li key={app.id} className="grid grid-cols-1 gap-4 border-b border-[var(--line)] py-6 sm:grid-cols-12 sm:items-center">
                <div className="flex items-center gap-4 sm:col-span-4">
                  {app.icon && (
                    <Image src={app.icon} alt="" width={48} height={48} className="h-12 w-12 rounded-[13px]" />
                  )}
                  <div>
                    <p className="text-[16px] font-semibold text-[var(--ink)]">{app.name}</p>
                    <p className="text-[13px] text-[var(--muted)]">
                      v{app.version}, {app.apkSize}, {app.platform}
                    </p>
                  </div>
                </div>
                <div className="min-w-0 sm:col-span-5">
                  <p className="text-[12px] text-[var(--faint)]">SHA-256</p>
                  <code className="code-token mt-1 block text-[12px] leading-relaxed text-[var(--muted)]">
                    {app.sha256}
                  </code>
                </div>
                <div className="flex flex-wrap gap-2 sm:col-span-3 sm:justify-end">
                  {app.sha256 && <CopyChecksumButton value={app.sha256} label="Copy" />}
                  <a href={app.apkDownloadUrl ?? undefined} download className="btn btn-light btn-sm">
                    <Download size={15} aria-hidden="true" />
                    <span>APK</span>
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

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
        className="studio-dialog m-auto max-h-[92dvh] w-[min(94vw,60rem)] overflow-y-auto overscroll-contain p-0"
      >
        {inspectedApp && (
          <div style={{ backgroundColor: getAppWorld(inspectedApp.id).bg }}>
            {inspectedApp.featureGraphic && (
              <div className="relative aspect-[1024/500] max-h-[42vh] w-full overflow-hidden">
                <Image
                  src={inspectedApp.featureGraphic}
                  alt={`${inspectedApp.name} key art`}
                  fill
                  sizes="60rem"
                  className="object-cover"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_50%,rgba(0,0,0,0.6)_100%)]" />
                <button
                  type="button"
                  onClick={closeInspectDialog}
                  aria-label="Close application details"
                  className="icon-btn absolute top-4 right-4 bg-[rgba(10,11,14,0.6)] backdrop-blur"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
            )}

            <div className="p-6 sm:p-10">
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div>
                  <p className="text-[13px]" style={{ color: getAppWorld(inspectedApp.id).accent }}>
                    {getAppWorld(inspectedApp.id).kind}
                  </p>
                  <h2 id="catalog-dialog-title" className="type-poster mt-2 text-[clamp(2.75rem,6vw,4.5rem)]">
                    {inspectedApp.name.replace(/\s*\(.*\)$/, "")}
                  </h2>
                </div>
                <StatusText status={inspectedApp.status} className="text-[14px] text-[var(--muted)]" />
              </div>

              <p className="mt-6 max-w-[64ch] text-[16px] leading-relaxed text-[var(--ink)]">{inspectedApp.summary}</p>

              <ul className="mt-6 grid grid-cols-1 gap-x-8 border-t border-[rgba(245,244,239,0.14)] sm:grid-cols-2">
                {inspectedApp.highlights.map((item) => (
                  <li key={item} className="border-b border-[rgba(245,244,239,0.14)] py-3 text-[14px] leading-snug text-[var(--muted)]">
                    {item}
                  </li>
                ))}
              </ul>

              {getAppWorld(inspectedApp.id).tags?.map((group) => (
                <div key={group.title} className="mt-6">
                  <p className="text-[12px] text-[var(--faint)]">{group.title}</p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li key={item} className="chip border-[rgba(245,244,239,0.18)] text-[12.5px]">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {inspectedApp.status === "Coming Soon" && (
                <p className="mt-8 rounded-xl border border-[rgba(245,244,239,0.14)] px-4 py-3 text-[14px] leading-relaxed text-[var(--muted)]">
                  <span className="font-semibold text-[var(--ink)]">Not out yet. </span>
                  The release build is signed and ready; it will appear here with a download
                  and fingerprint once it is live on Uptodown.
                </p>
              )}

              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
                <div className="col-span-2">
                  <dt className="text-[12px] text-[var(--faint)]">Package</dt>
                  <dd className="mt-1">
                    <code className="code-token text-[14px]">{inspectedApp.packageId}</code>
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[var(--faint)]">Version</dt>
                  <dd className="mt-1 text-[14px]">{inspectedApp.version}</dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[var(--faint)]">SDK</dt>
                  <dd className="mt-1 text-[14px]">{inspectedApp.sdkRange}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-[12px] text-[var(--faint)]">Permissions</dt>
                  <dd className="mt-1 flex flex-wrap gap-2">
                    {inspectedApp.permissions.map((perm) => (
                      <code key={perm} className="code-token text-[13px]">
                        {perm}
                      </code>
                    ))}
                  </dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-[12px] text-[var(--faint)]">Privacy</dt>
                  <dd className="mt-1 text-[14px] leading-relaxed text-[var(--muted)]">{inspectedApp.privacySummary}</dd>
                </div>
                {inspectedApp.sha256 && (
                  <div className="col-span-2 sm:col-span-4">
                    <dt className="text-[12px] text-[var(--faint)]">APK SHA-256</dt>
                    <dd className="mt-1 flex flex-wrap items-center gap-3">
                      <code className="code-token text-[13px] break-all">{inspectedApp.sha256}</code>
                      <CopyChecksumButton value={inspectedApp.sha256} />
                    </dd>
                  </div>
                )}
              </dl>

              {(inspectedApp.apkDownloadUrl || inspectedApp.uptodownUrl || inspectedApp.playUrl) && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {inspectedApp.apkDownloadUrl && (
                    <a href={inspectedApp.apkDownloadUrl} download className="btn btn-primary">
                      <Download size={16} aria-hidden="true" />
                      <RollLabel>{`Download APK${inspectedApp.apkSize ? `, ${inspectedApp.apkSize}` : ""}`}</RollLabel>
                    </a>
                  )}
                  {inspectedApp.playUrl && (
                    <a href={inspectedApp.playUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                      <Play size={15} fill="currentColor" aria-hidden="true" />
                      <RollLabel>Play in browser</RollLabel>
                    </a>
                  )}
                  {inspectedApp.uptodownUrl && (
                    <a href={inspectedApp.uptodownUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                      <RollLabel>Uptodown</RollLabel>
                      <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}

              {inspectedApp.screenshots.length > 0 && (
                <div className="mt-12">
                  <h3 className="text-[14px] font-medium text-[var(--muted)]">
                    {inspectedApp.screenshots.length} captures from the device
                  </h3>
                  <ul className="-mx-6 mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] sm:-mx-10 sm:px-10">
                    {inspectedApp.screenshots.map((shot) => (
                      <li key={shot.src} className="w-[44%] max-w-[200px] shrink-0 snap-start sm:w-[180px]">
                        <figure>
                          <div className="phone">
                            <div className="phone-screen">
                              <Image src={shot.src} alt={shot.alt} fill sizes="200px" className="object-cover" />
                            </div>
                          </div>
                          <figcaption className="mt-3 text-[12px] leading-snug text-[var(--muted)]">
                            {shot.caption}
                          </figcaption>
                        </figure>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
