"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  playCurtainLiftCue,
  playDropDetachCue,
  playDropFloodCue,
  playPieceConstructCue,
  playPlateOpenCue,
  playSealStampCue,
  unlockAudioContext,
} from "@/lib/sound";

const PIECE_EASE = [0.22, 1, 0.36, 1] as const;

const SPLASH_DROPLETS = [
  { x: -135, y: -95, size: 10 },
  { x: 128, y: -82, size: 8 },
  { x: -165, y: 18, size: 7 },
  { x: 160, y: 24, size: 9 },
  { x: -95, y: 118, size: 8 },
  { x: 110, y: 112, size: 7 },
] as const;

interface IntroLoaderProps {
  onFinish: () => void;
}

// physical gravity ink droplet forming at top edge, falling and splashing into crimson flood and staged crest build
export function IntroLoader({ onFinish }: IntroLoaderProps) {
  const prefersReduced = useReducedMotion();
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const reduced =
      prefersReduced || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const timers: number[] = [];
    const schedule = (fn: () => void, ms: number) => {
      const id = window.setTimeout(fn, ms);
      timers.push(id);
    };

    const tryUnlock = () => {
      void unlockAudioContext();
    };

    tryUnlock();
    window.addEventListener("pointerdown", tryUnlock, { passive: true });
    window.addEventListener("keydown", tryUnlock);

    if (reduced) {
      schedule(() => setIsExiting(true), 120);
      schedule(onFinish, 360);
    } else {
      schedule(playDropDetachCue, 480);
      schedule(playDropFloodCue, 1410);
      schedule(playPlateOpenCue, 1950);
      schedule(() => playPieceConstructCue(0), 2120);
      schedule(() => playPieceConstructCue(1), 2260);
      schedule(() => playPieceConstructCue(2), 2400);
      schedule(() => playPieceConstructCue(3), 2540);
      schedule(playSealStampCue, 2680);
      schedule(() => {
        playCurtainLiftCue();
        setIsExiting(true);
      }, 3300);
      schedule(onFinish, 3800);
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsExiting(true);
        schedule(onFinish, 260);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      window.removeEventListener("pointerdown", tryUnlock);
      window.removeEventListener("keydown", tryUnlock);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [prefersReduced, onFinish]);

  return (
    <motion.div
      aria-hidden="true"
      initial={{ y: "0%" }}
      animate={{ y: isExiting ? "-100%" : "0%" }}
      transition={{ duration: 0.48, ease: [0.76, 0, 0.24, 1] }}
      className="pointer-events-none fixed inset-0 z-[70] flex items-center justify-center overflow-hidden bg-[#0D0F13]"
    >
      <motion.div
        style={{ transformOrigin: "top center" }}
        initial={{ scaleY: 0, scaleX: 1.2, opacity: 0 }}
        animate={{
          scaleY: [0, 1.3, 0.25, 0],
          scaleX: [1.2, 0.85, 1, 0.8],
          opacity: [0, 1, 0.9, 0],
        }}
        transition={{
          delay: 0.14,
          duration: 0.44,
          times: [0, 0.72, 0.88, 1],
          ease: PIECE_EASE,
        }}
        className="absolute top-0 left-1/2 -translate-x-1/2"
      >
        <svg width="36" height="26" viewBox="0 0 36 26" fill="none">
          <path
            d="M0 0H36C27 4 22 16 18 25C14 16 9 4 0 0Z"
            fill="#C81E1E"
          />
        </svg>
      </motion.div>

      <motion.div
        style={{ transformOrigin: "center bottom" }}
        initial={{ y: "-2vh", scaleX: 0.65, scaleY: 0.75, opacity: 0 }}
        animate={{
          y: ["-2vh", "2.5vh", "48.5vh", "50vh"],
          scaleX: [0.65, 0.95, 0.76, 2.25],
          scaleY: [0.75, 1.15, 1.48, 0.24],
          opacity: [0, 1, 1, 0],
        }}
        transition={{
          delay: 0.3,
          duration: 1.15,
          times: [0, 0.2, 0.95, 1],
          ease: [
            [0.25, 0.1, 0.25, 1],
            [0.64, 0, 1, 1],
            [0.22, 1, 0.36, 1],
          ],
        }}
        className="absolute top-0 left-1/2 -translate-x-1/2"
      >
        <svg width="30" height="48" viewBox="0 0 30 48" fill="none">
          <path
            d="M15 0C16 12 29 22 29 33C29 41.284 22.732 48 15 48C7.268 48 1 41.284 1 33C1 22 14 12 15 0Z"
            fill="#C81E1E"
          />
        </svg>
      </motion.div>

      {SPLASH_DROPLETS.map((bead, idx) => (
        <motion.span
          key={idx}
          initial={{ x: 0, y: 0, scale: 0.4, opacity: 0 }}
          animate={{
            x: [0, bead.x * 0.7, bead.x],
            y: [0, bead.y * 0.65, bead.y + 18],
            scale: [0.4, 1.1, 0.2],
            opacity: [0, 1, 0],
          }}
          transition={{
            delay: 1.4,
            duration: 0.48,
            times: [0, 0.38, 1],
            ease: PIECE_EASE,
          }}
          style={{ width: bead.size, height: bead.size }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C81E1E]"
        />
      ))}

      <motion.div
        initial={{ clipPath: "circle(0% at 50% 50%)" }}
        animate={{ clipPath: "circle(150% at 50% 50%)" }}
        transition={{ delay: 1.4, duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 bg-[#C81E1E]"
      />

      <motion.div
        initial={{ scale: 0.1, opacity: 0 }}
        animate={{ scale: 5.2, opacity: [0, 0.55, 0] }}
        transition={{ delay: 1.41, duration: 0.64, ease: [0.16, 1, 0.3, 1] }}
        className="absolute h-28 w-28 rounded-full border-2 border-[#F2F2ED]/55"
      />

      <div className="relative z-10 flex flex-col items-center">
        <svg
          width="112"
          height="112"
          viewBox="0 0 64 64"
          fill="none"
          className="h-24 w-24 sm:h-28 sm:w-28"
        >
          <motion.rect
            x="2"
            y="2"
            width="60"
            height="60"
            rx="10"
            fill="#0D0F13"
            stroke="#F2F2ED"
            strokeOpacity="0.24"
            strokeWidth="1.5"
            style={{ transformOrigin: "32px 32px" }}
            initial={{ scale: 0.35, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.94, duration: 0.32, ease: PIECE_EASE }}
          />

          <motion.path
            d="M20 15H37L29 23H21L25 27H19L14 21Z"
            fill="#F2F2ED"
            initial={{ x: -20, y: -12, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            transition={{ delay: 2.12, duration: 0.25, ease: PIECE_EASE }}
          />

          <motion.path
            d="M40 15H41V21L18 44H15V40Z"
            fill="#F2F2ED"
            initial={{ x: 20, y: -20, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            transition={{ delay: 2.26, duration: 0.25, ease: PIECE_EASE }}
          />

          <motion.path
            d="M42 25H49L25 49H18Z"
            fill="#F2F2ED"
            initial={{ x: -20, y: 20, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            transition={{ delay: 2.4, duration: 0.25, ease: PIECE_EASE }}
          />

          <motion.path
            d="M44 49H27L35 41H43L39 37H45L50 43Z"
            fill="#F2F2ED"
            initial={{ x: 20, y: 12, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            transition={{ delay: 2.54, duration: 0.25, ease: PIECE_EASE }}
          />

          <motion.rect
            x="44"
            y="15"
            width="6"
            height="6"
            fill="#C81E1E"
            style={{ transformOrigin: "47px 18px" }}
            initial={{ scale: 2.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 2.68, duration: 0.24, ease: PIECE_EASE }}
          />
        </svg>

        <div className="mt-6 overflow-hidden">
          <motion.div
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ delay: 2.74, duration: 0.36, ease: PIECE_EASE }}
            className="flex flex-col items-center text-center"
          >
            <span className="editorial-heading text-2xl font-bold tracking-[0.14em] text-[#F2F2ED] uppercase sm:text-3xl">
              Zenkaimaster
            </span>
            <span className="jp-mark mt-1 text-xs tracking-[0.2em] text-[#F2F2ED]/85" lang="ja">
              全開マスター
            </span>
          </motion.div>
        </div>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.72, 0.72, 0] }}
        transition={{ delay: 0.35, duration: 2.7, times: [0, 0.15, 0.85, 1] }}
        className="absolute bottom-7 text-[12px] tracking-[0.04em] text-[#F2F2ED]/80"
      >
        Tap anywhere for sound / Press Esc to skip
      </motion.p>
    </motion.div>
  );
}
