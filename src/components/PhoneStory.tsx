"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { AppScreenshot } from "@/data/catalog";
import { cn } from "@/lib/utils";

export interface StoryStep {
  readonly title: string;
  readonly body: string;
  readonly shotIndex: number;
}

interface PhoneStoryProps {
  readonly appName: string;
  readonly screenshots: readonly AppScreenshot[];
  readonly steps: readonly StoryStep[];
  readonly accent: string;
}

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

// scroll story: copy blocks scroll past a pinned phone whose screen follows the block in view
export function PhoneStory({ appName, screenshots, steps, accent }: PhoneStoryProps) {
  const [activeStep, setActiveStep] = useState(0);
  const [zoomIndex, setZoomIndex] = useState<number | null>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const nodes = stepRefs.current.filter((node): node is HTMLLIElement => Boolean(node));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.step);
            if (!Number.isNaN(idx)) {
              setActiveStep(idx);
            }
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const openZoom = useCallback((shotIndex: number) => {
    setZoomIndex(shotIndex);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  const closeZoom = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setZoomIndex(null);
  }, []);

  const stepZoom = useCallback(
    (delta: number) => {
      setZoomIndex((current) =>
        current === null ? null : (current + delta + screenshots.length) % screenshots.length
      );
    },
    [screenshots.length]
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    const handleClose = () => setZoomIndex(null);
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        stepZoom(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        stepZoom(-1);
      }
    };
    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("keydown", handleKey);
    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("keydown", handleKey);
    };
  }, [stepZoom]);

  const activeShot = screenshots[steps[activeStep]?.shotIndex ?? 0] ?? screenshots[0];
  const zoomShot = zoomIndex !== null ? screenshots[zoomIndex] ?? null : null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-10">
      <ol className="lg:col-span-6">
        {steps.map((step, idx) => {
          const shot = screenshots[step.shotIndex];
          const isActive = idx === activeStep;
          return (
            <li
              key={step.title}
              ref={(node) => {
                stepRefs.current[idx] = node;
              }}
              data-step={idx}
              className="flex flex-col justify-center border-t border-[var(--line)] py-14 first:border-t-0 lg:min-h-[72vh] lg:border-t-0 lg:py-10"
            >
              <span className="index-label">
                0{idx + 1} / 0{steps.length}
              </span>
              <h3
                className={cn(
                  "type-poster mt-4 text-[clamp(2.75rem,5.5vw,5rem)] transition-colors duration-500",
                  isActive ? "text-[var(--ink)]" : "text-[var(--ink)] lg:text-[var(--faint)]"
                )}
              >
                {step.title}
              </h3>
              <p className="type-lead mt-5 max-w-[40ch] text-[var(--muted)]">{step.body}</p>

              {shot && (
                <button
                  type="button"
                  onClick={() => openZoom(step.shotIndex)}
                  aria-label={`Enlarge ${appName} screenshot: ${shot.caption}`}
                  className="phone mt-10 w-[62%] max-w-[260px] lg:hidden"
                >
                  <span className="phone-screen block">
                    <Image src={shot.src} alt={shot.alt} fill sizes="62vw" className="object-cover" />
                  </span>
                </button>
              )}
            </li>
          );
        })}
      </ol>

      <div className="hidden lg:col-span-6 lg:block">
        <div className="sticky top-0 flex h-[100svh] items-center justify-center gap-10">
          <div className="flex flex-col items-center">
            <button
              type="button"
              onClick={() => openZoom(steps[activeStep]?.shotIndex ?? 0)}
              aria-label={`Enlarge ${appName} screenshot: ${activeShot.caption}`}
              data-cursor="Zoom"
              className="phone w-[clamp(240px,22vw,330px)]"
            >
              <span className="phone-screen block">
                <AnimatePresence initial={false}>
                  <motion.span
                    key={activeShot.src}
                    className="absolute inset-0 block"
                    initial={{ clipPath: "inset(100% 0 0 0)", scale: 1.12, zIndex: 2 }}
                    animate={{ clipPath: "inset(0% 0 0 0)", scale: 1, zIndex: 2 }}
                    exit={{ zIndex: 1, opacity: 0.35, scale: 0.95 }}
                    transition={{ duration: 0.9, ease: EASE_EXPO }}
                  >
                    <Image
                      src={activeShot.src}
                      alt={activeShot.alt}
                      fill
                      sizes="330px"
                      className="object-cover"
                    />
                  </motion.span>
                </AnimatePresence>
              </span>
            </button>
            <p className="mt-6 max-w-[32ch] text-center text-[13px] leading-snug text-[var(--muted)]">
              {activeShot.caption}
            </p>
          </div>

          <ol aria-hidden="true" className="flex flex-col gap-3">
            {steps.map((step, idx) => (
              <li key={step.title} className="flex items-center gap-3">
                <span
                  className="block h-px transition-all duration-500"
                  style={{
                    width: idx === activeStep ? 28 : 12,
                    backgroundColor: idx === activeStep ? accent : "var(--line-strong)",
                  }}
                />
                <span
                  className={cn(
                    "index-label transition-colors duration-500",
                    idx === activeStep ? "text-[var(--ink)]" : "text-[var(--faint)]"
                  )}
                >
                  0{idx + 1}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        data-lenis-prevent
        aria-labelledby="story-zoom-title"
        onClick={(event) => {
          const dialog = dialogRef.current;
          if (!dialog || event.target !== dialog) {
            return;
          }
          const rect = dialog.getBoundingClientRect();
          const outside =
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom;
          if (outside) {
            closeZoom();
          }
        }}
        className="studio-dialog m-auto max-h-[94dvh] w-[min(94vw,46rem)] overflow-y-auto overscroll-contain p-5 sm:p-7"
      >
        {zoomShot && zoomIndex !== null && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-[minmax(0,300px)_1fr] sm:items-start sm:gap-8">
            <div className="phone mx-auto w-full max-w-[280px] sm:max-w-none">
              <div className="phone-screen">
                <Image src={zoomShot.src} alt={zoomShot.alt} fill sizes="300px" className="object-cover" />
              </div>
            </div>
            <div className="flex h-full flex-col gap-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="index-label">
                    0{zoomIndex + 1} / 0{screenshots.length}
                  </p>
                  <h2 id="story-zoom-title" className="editorial-heading mt-2 text-2xl font-semibold">
                    {appName} capture {zoomIndex + 1}
                  </h2>
                </div>
                <button type="button" onClick={closeZoom} aria-label="Close screenshot" className="icon-btn">
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
              <p className="text-[16px] leading-relaxed text-[var(--ink)]">{zoomShot.caption}</p>
              <p className="tabular-nums text-[13px] text-[var(--muted)]">
                Captured on device, shown at {zoomShot.width} x {zoomShot.height}
              </p>
              <div className="mt-auto flex items-center gap-2 pt-2">
                <button type="button" onClick={() => stepZoom(-1)} className="btn btn-ghost btn-sm">
                  <ChevronLeft size={16} aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button type="button" onClick={() => stepZoom(1)} className="btn btn-light btn-sm">
                  <span>Next</span>
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>

      <p className="mt-10 flex items-center gap-2 text-[13px] text-[var(--muted)] lg:col-span-12 lg:mt-0">
        <Maximize2 size={14} aria-hidden="true" />
        Tap or click any phone to see the capture full size.
      </p>
    </div>
  );
}
