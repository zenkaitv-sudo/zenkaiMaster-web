"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MotionConfig, motion, useScroll, useSpring } from "motion/react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { IntroLoader } from "@/components/IntroLoader";
import { StudioCursor } from "@/components/StudioCursor";
import { unlockAudioContext } from "@/lib/sound";

interface MotionProviderProps {
  children: React.ReactNode;
}

const IntroReplayContext = createContext<(() => void) | null>(null);
const IntroActiveContext = createContext(false);

export function useIntroReplay(): (() => void) | null {
  return useContext(IntroReplayContext);
}

// lets hero content hold its entrance until the intro curtain has lifted
export function useIntroActive(): boolean {
  return useContext(IntroActiveContext);
}

// wrap client transitions in reduced motion preferences, lenis smooth scrolling, intro replay, and top progress bar
export function MotionProvider({ children }: MotionProviderProps) {
  const pathname = usePathname();
  const [showIntro, setShowIntro] = useState(true);
  const [introRunId, setIntroRunId] = useState(0);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const handleFinishIntro = useCallback(() => {
    setShowIntro(false);
  }, []);

  const replayIntro = useCallback(() => {
    void unlockAudioContext();
    setIntroRunId((prev) => prev + 1);
    setShowIntro(true);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (reduced || coarsePointer) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      anchors: true,
      allowNestedScroll: true,
      prevent: (node) => Boolean(node.closest("dialog")),
      virtualScroll: () => !document.querySelector("dialog[open]"),
    });

    let rafId = 0;
    const onFrame = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(onFrame);
    };

    rafId = window.requestAnimationFrame(onFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [pathname]);

  return (
    <IntroReplayContext.Provider value={replayIntro}>
      <IntroActiveContext.Provider value={showIntro}>
        <MotionConfig reducedMotion="user">
          <StudioCursor />
          {showIntro && <IntroLoader key={introRunId} onFinish={handleFinishIntro} />}
          <motion.div
            aria-hidden="true"
            style={{ scaleX: smoothProgress }}
            className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-[var(--accent)] motion-reduce:hidden"
          />
          {children}
        </MotionConfig>
      </IntroActiveContext.Provider>
    </IntroReplayContext.Provider>
  );
}
