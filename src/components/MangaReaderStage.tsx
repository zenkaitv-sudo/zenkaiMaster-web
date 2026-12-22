"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Maximize2, X } from "lucide-react";
import { ZENKAI_CATALOG } from "@/data/catalog";
import { cn } from "@/lib/utils";

interface MangaScreenTab {
  readonly index: number;
  readonly label: string;
  readonly tag: string;
}

const SCREEN_TABS: readonly MangaScreenTab[] = [
  { index: 0, label: "Discovery Feed", tag: "Home & Genres" },
  { index: 1, label: "Title Details", tag: "Dual Sources" },
  { index: 2, label: "Chapter Reader", tag: "Vertical & Paged" },
  { index: 3, label: "Live Search", tag: "Status Filters" },
];

// interactive zen manga showcase showing real android app captures on click with thumbnail switcher and lightbox
export function MangaReaderStage() {
  const mangaApp = ZENKAI_CATALOG.find((item) => item.id === "manga");
  const screenshots = mangaApp?.screenshots ?? [];

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [zoomedOpen, setZoomedOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const prefersReduced = useReducedMotion();

  const activeTab = SCREEN_TABS[selectedIndex] ?? SCREEN_TABS[0];
  const activeShot = screenshots[selectedIndex] ?? screenshots[0];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    const onClose = () => setZoomedOpen(false);
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  const openLightbox = () => {
    setZoomedOpen(true);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeLightbox = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
    setZoomedOpen(false);
  };

  if (!activeShot) {
    return null;
  }

  return (
    <div className="rounded-[1.75rem] border border-[var(--line)] bg-[var(--surface)] p-3 sm:p-5">
      <div className="mb-4 overflow-hidden rounded-2xl bg-[#090B10]">
        <div className="relative h-24 w-full sm:h-28">
          <Image
            src="/images/manga/feature_graphic_1024x500.webp"
            alt="Zen Manga promotional header graphic"
            fill
            sizes="(max-width: 1024px) 90vw, 50vw"
            className="object-cover object-center opacity-85"
          />
          <div className="hero-dark-scrim absolute inset-0" aria-hidden="true" />
          <div className="relative z-10 flex h-full items-end justify-between px-4 pb-3">
            <div className="flex items-center gap-2.5">
              <Image
                src="/images/manga/mascot.svg"
                alt="Zen Manga mascot crest"
                width={22}
                height={22}
                className="h-[22px] w-[22px] invert"
              />
              <span className="text-[13px] font-semibold text-[var(--ink)]">
                Zen Manga Captures ({screenshots.length})
              </span>
            </div>
            <span className="code-token text-[12px] text-[var(--muted)]">
              React Native / NativeWind
            </span>
          </div>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Zen Manga application screens"
        className="flex flex-wrap gap-2 pb-4"
      >
        {SCREEN_TABS.map((tab) => {
          const active = tab.index === selectedIndex;
          return (
            <button
              key={tab.label}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedIndex(tab.index)}
              className={cn(
                "press-target inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-[14px] font-medium transition-colors",
                active
                  ? "border-transparent bg-[var(--ink)] text-[var(--bg)]"
                  : "border-[var(--line)] bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--ink)]"
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 rounded-2xl bg-[#090B10] p-4 sm:grid-cols-12 sm:items-center sm:p-6">
        <div className="flex justify-center sm:col-span-6">
          <button
            type="button"
            onClick={openLightbox}
            aria-label={`Enlarge screenshot: ${activeShot.caption}`}
            className="group relative w-[min(100%,215px)] overflow-hidden rounded-[1.4rem] border border-[var(--line-strong)] bg-[#05070B] p-1 text-left shadow-[0_30px_60px_-30px_rgba(0,0,0,0.85)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-text)]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeShot.src}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0.4, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReduced ? { opacity: 1 } : { opacity: 0.4, scale: 0.98 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="relative aspect-[1240/2772] w-full overflow-hidden rounded-[1.1rem]"
              >
                <Image
                  src={activeShot.src}
                  alt={activeShot.alt}
                  fill
                  sizes="220px"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <span className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0A0B0E]/85 text-[#F5F4EF] opacity-85 backdrop-blur transition-opacity group-hover:opacity-100">
              <Maximize2 size={15} aria-hidden="true" />
            </span>
          </button>
        </div>

        <div className="flex flex-col gap-4 sm:col-span-6">
          <div>
            <p className="text-[12px] font-semibold text-[var(--accent-text)]">
              {activeTab.tag}
            </p>
            <h3 className="editorial-heading mt-1 text-xl font-semibold text-[var(--ink)]">
              {activeTab.label}
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[var(--muted)]">
              {activeShot.caption}
            </p>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {screenshots.map((shot, idx) => {
              const selected = idx === selectedIndex;
              return (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`Select screen ${idx + 1}: ${SCREEN_TABS[idx]?.label ?? ""}`}
                  className={cn(
                    "press-target relative aspect-[1240/2772] overflow-hidden rounded-lg bg-[#05070B] transition-opacity",
                    selected ? "opacity-100 ring-2 ring-[var(--accent-text)]" : "opacity-50 hover:opacity-85"
                  )}
                >
                  <Image
                    src={shot.src}
                    alt=""
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        data-lenis-prevent
        aria-label={activeShot.caption}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            closeLightbox();
          }
        }}
        className="studio-dialog m-auto max-h-[92dvh] w-[min(92vw,28rem)] overflow-y-auto overscroll-contain p-4"
      >
        {zoomedOpen && (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[14px] font-semibold">{activeTab.label}</p>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close magnified screenshot"
                className="icon-btn"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <div className="relative aspect-[1240/2772] w-full overflow-hidden rounded-[1.25rem] bg-[#070A10]">
              <Image
                src={activeShot.src}
                alt={activeShot.alt}
                fill
                sizes="(max-width: 640px) 88vw, 420px"
                className="object-contain"
              />
            </div>
            <p className="text-[13px] leading-snug text-[var(--muted)]">
              {activeShot.caption}
            </p>
          </div>
        )}
      </dialog>
    </div>
  );
}
