"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { ArrowUpRight, Maximize2, Play } from "lucide-react";

const LABEL_ICONS: Record<string, typeof ArrowUpRight> = {
  Play,
  Zoom: Maximize2,
};

// the system cursor stays as it is everywhere; over media tagged data-cursor it becomes a labelled bubble
export function StudioCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [shownLabel, setShownLabel] = useState("");
  const [pressed, setPressed] = useState(false);

  const pointerX = useMotionValue(-200);
  const pointerY = useMotionValue(-200);
  const x = useSpring(pointerX, { stiffness: 520, damping: 38, mass: 0.35 });
  const y = useSpring(pointerY, { stiffness: 520, damping: 38, mass: 0.35 });

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = prefersReduced || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) {
      return;
    }

    const root = document.documentElement;
    root.classList.add("has-cursor-bubble");
    const enableTimer = window.setTimeout(() => setEnabled(true), 0);

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        return;
      }
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-cursor]") : null;
      const next = target?.dataset.cursor ?? null;
      setLabel(next);
      if (next) {
        setShownLabel(next);
      }
    };
    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => setLabel(null);

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown, { passive: true });
    window.addEventListener("pointerup", handleUp, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.clearTimeout(enableTimer);
      root.classList.remove("has-cursor-bubble");
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [prefersReduced, pointerX, pointerY]);

  if (!enabled) {
    return null;
  }

  const Icon = LABEL_ICONS[shownLabel] ?? ArrowUpRight;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y, translateX: "-50%", translateY: "-50%" }}
      animate={{ scale: label ? (pressed ? 0.88 : 1) : 0, opacity: label ? 1 : 0 }}
      transition={{ type: "spring", stiffness: 420, damping: 26, mass: 0.6 }}
      className="pointer-events-none fixed top-0 left-0 z-[80] grid h-[88px] w-[88px] place-items-center rounded-full bg-[var(--ink)] text-[#0A0B0E] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.6)]"
    >
      <span className="flex flex-col items-center gap-1 text-[11px] font-semibold tracking-[0.06em] uppercase">
        <Icon size={16} strokeWidth={2.2} aria-hidden="true" />
        {shownLabel}
      </span>
    </motion.div>
  );
}
