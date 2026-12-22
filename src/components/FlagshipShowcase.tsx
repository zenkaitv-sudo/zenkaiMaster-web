"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { MangaReaderStage } from "@/components/MangaReaderStage";
import { PlayableGame } from "@/components/PlayableGame";
import { getAppDestination, getAppWorld } from "@/components/ui";
import { ZENKAI_CATALOG, type ZenkaiApp } from "@/data/catalog";
import { cn } from "@/lib/utils";

const PREVIEW_NOTES: Record<string, string> = {
  "vault-ghost": "The full game, the same build as the APK. Press play and try the first vault.",
  "stack-or-stop": "The full game, the same build as the APK. Press play and see how high you get.",
  manga: "Flip through real screens from the in-development reader.",
};

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

// releases that have something to try on this page: a playable build or a capture viewer
const PREVIEW_APPS = ZENKAI_CATALOG.filter((app) => Boolean(app.playUrl) || app.id === "manga");

// live preview bay: game list on the left, the real game or capture viewer on the right
export function FlagshipShowcase() {
  const [activeId, setActiveId] = useState<string>(PREVIEW_APPS[0].id);
  const activeApp = PREVIEW_APPS.find((item) => item.id === activeId) ?? PREVIEW_APPS[0];
  const world = getAppWorld(activeApp.id);

  const renderStage = (app: ZenkaiApp) => {
    if (app.playUrl) {
      const appWorld = getAppWorld(app.id);
      return (
        <div
          className="rounded-[1.75rem] border border-[var(--line)] bg-[var(--surface)] px-5 py-10 sm:px-10 sm:py-12"
          style={stageBackground(appWorld.bg)}
        >
          <PlayableGame
            title={app.name}
            src={app.playUrl}
            poster={app.screenshots[0]?.src ?? app.icon ?? ""}
            accent={appWorld.accent}
            controls={appWorld.controls}
          />
        </div>
      );
    }
    return <MangaReaderStage />;
  };

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
      <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
        <div
          role="tablist"
          aria-label="Choose a preview"
          aria-orientation="vertical"
          className="-mx-[var(--page-margin)] flex gap-6 overflow-x-auto px-[var(--page-margin)] [scrollbar-width:none] lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-[var(--line)] lg:px-0"
        >
          {PREVIEW_APPS.map((app, idx) => {
            const active = app.id === activeId;
            return (
              <button
                key={app.id}
                type="button"
                role="tab"
                id={`preview-tab-${app.id}`}
                aria-selected={active}
                aria-controls="preview-panel"
                onClick={() => setActiveId(app.id)}
                className={cn(
                  "group relative flex shrink-0 items-baseline gap-4 py-3 text-left transition-colors lg:border-b lg:border-[var(--line)] lg:py-5",
                  active ? "text-[var(--ink)]" : "text-[var(--faint)] hover:text-[var(--ink)]"
                )}
              >
                <span className="index-label hidden lg:inline">0{idx + 1}</span>
                <span className="editorial-heading text-[clamp(1.5rem,2.4vw,2.25rem)] leading-none font-semibold">
                  {app.name.replace(/\s*\(.*\)$/, "")}
                </span>
                <span className="hidden text-[12px] text-[var(--muted)] xl:inline">
                  {app.playUrl ? "Playable" : "Screens"}
                </span>
                {active && (
                  <motion.span
                    layoutId="preview-active-bar"
                    transition={{ type: "spring", duration: 0.5, bounce: 0 }}
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-px h-[2px] lg:top-0 lg:right-auto lg:bottom-0 lg:-left-4 lg:h-auto lg:w-[2px]"
                    style={{ backgroundColor: world.accent }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeApp.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: EASE_EXPO }}
            className="mt-6 lg:mt-8"
          >
            <p className="max-w-[34ch] text-[15px] leading-relaxed text-[var(--muted)]">
              {PREVIEW_NOTES[activeApp.id]}
            </p>
            <Link
              href={getAppDestination(activeApp)}
              className="link-draw mt-4 inline-flex min-h-11 items-center text-[15px] font-medium text-[var(--ink)]"
            >
              {activeApp.detailRoute ? `Go to ${activeApp.name}` : `${activeApp.name} screens and specs`}
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="lg:col-span-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeApp.id}
            id="preview-panel"
            role="tabpanel"
            aria-labelledby={`preview-tab-${activeApp.id}`}
            initial={{ opacity: 0, clipPath: "inset(0 0 12% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE_EXPO }}
          >
            {renderStage(activeApp)}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

// tint the stage with the release's own colour world
function stageBackground(color: string): React.CSSProperties {
  return { backgroundImage: `radial-gradient(120% 90% at 70% 0%, ${color} 0%, transparent 70%)` };
}
