"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { EditorialRevealRow, ScrollPrintParallax } from "@/components/ScrollPrimitives";
import type { AppScreenshot } from "@/data/catalog";

interface ScreenshotGalleryProps {
  readonly appName: string;
  readonly screenshots: readonly AppScreenshot[];
}

// interactive portrait device gallery using native modal dialog for accessible full-size inspection
export function ScreenshotGallery({ appName, screenshots }: ScreenshotGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const pointerDownOutsideRef = useRef(false);

  const openModalAt = useCallback((index: number) => {
    setActiveIndex(index);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  const closeModal = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
    setActiveIndex(null);
  }, []);

  const stepImage = useCallback(
    (delta: number) => {
      setActiveIndex((current) => {
        if (current === null || screenshots.length === 0) {
          return null;
        }
        return (current + delta + screenshots.length) % screenshots.length;
      });
    },
    [screenshots.length]
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    const handleNativeClose = () => {
      dialog.returnValue = "";
      setActiveIndex(null);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!dialog.open) {
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        stepImage(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        stepImage(-1);
      }
    };

    dialog.addEventListener("close", handleNativeClose);
    dialog.addEventListener("keydown", handleKeyDown);

    return () => {
      dialog.removeEventListener("close", handleNativeClose);
      dialog.removeEventListener("keydown", handleKeyDown);
    };
  }, [stepImage]);

  const isOutsideDialog = (event: React.PointerEvent<HTMLDialogElement>, dialog: HTMLDialogElement) => {
    const rect = dialog.getBoundingClientRect();
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    );
  };

  const activeShot = activeIndex !== null ? screenshots[activeIndex] ?? null : null;

  return (
    <div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {screenshots.map((shot, idx) => (
          <ScrollPrintParallax
            key={shot.src}
            fromY={idx % 2 === 0 ? 12 : 24}
            toY={idx % 2 === 0 ? -10 : -20}
          >
            <EditorialRevealRow delay={(idx % 3) * 0.06}>
              <figure className="group flex flex-col bg-[var(--bg)] p-4">
                <button
                  type="button"
                  onClick={() => openModalAt(idx)}
                  aria-label={`Inspect ${appName} screen capture ${idx + 1}: ${shot.caption}`}
                  className="press-target relative block w-full overflow-hidden rounded-[2px] bg-[#0B0F17] text-left focus-visible:outline-[var(--accent)]"
                >
                  <div className="relative aspect-[1240/2772] w-full">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 44vw, 30vw"
                      className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.015]"
                    />
                  </div>
                  <span className="absolute right-3 bottom-3 inline-flex min-h-10 items-center gap-1.5 rounded-[2px] bg-[#0D0F13]/90 px-3 py-1.5 text-[13px] font-medium text-[var(--ink)]">
                    <Maximize2 size={14} aria-hidden="true" />
                    <span>Inspect</span>
                  </span>
                </button>
                <figcaption className="mt-3 text-[15px] leading-snug text-[var(--ink)]">
                  {shot.caption}
                </figcaption>
              </figure>
            </EditorialRevealRow>
          </ScrollPrintParallax>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        data-lenis-prevent
        aria-labelledby="screenshot-lightbox-title"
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
            closeModal();
          }
          pointerDownOutsideRef.current = false;
        }}
        className="m-auto max-h-[92dvh] w-[min(94vw,54rem)] overflow-y-auto overscroll-contain rounded-[4px] bg-[var(--surface)] p-5 text-[var(--ink)] sm:p-7"
      >
        {activeShot && activeIndex !== null && (
          <div className="flex flex-col gap-5">
            <div className="flex items-start justify-between gap-4 pb-2">
              <div>
                <h2 id="screenshot-lightbox-title" className="editorial-heading text-xl font-semibold">
                  {appName} capture {activeIndex + 1} of {screenshots.length}
                </h2>
                <p className="mt-1 text-[15px] text-[var(--muted)]">{activeShot.caption}</p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close capture preview"
                className="press-target inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg)]"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-[2px] bg-[#0B0F17] sm:max-w-[330px]">
              <Image
                src={activeShot.src}
                alt={activeShot.alt}
                width={activeShot.width}
                height={activeShot.height}
                className="h-auto w-full object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <p className="tabular-nums text-[14px] text-[var(--muted)]">
                Device resolution: {activeShot.width} x {activeShot.height} px
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepImage(-1)}
                  className="press-target inline-flex min-h-11 items-center gap-1.5 rounded-[2px] bg-[var(--bg)] px-4 text-[14px] font-semibold text-[var(--ink)] hover:bg-[var(--surface-strong)]"
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() => stepImage(1)}
                  className="press-target inline-flex min-h-11 items-center gap-1.5 rounded-[2px] bg-[var(--ink)] px-4 text-[14px] font-semibold text-[var(--bg)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                >
                  <span>Next</span>
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
