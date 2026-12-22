"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

type CursorIntent = "default" | "interactive" | "canvas" | "text" | "label";

// desktop ring cursor that reacts to links, canvases, and elements carrying a data-cursor label
export function StudioCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [intent, setIntent] = useState<CursorIntent>("default");
  const [label, setLabel] = useState("");

  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);

  const ringX = useSpring(pointerX, { stiffness: 360, damping: 30, mass: 0.45 });
  const ringY = useSpring(pointerY, { stiffness: 360, damping: 30, mass: 0.45 });

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced =
      prefersReduced || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!finePointer || reduced) {
      return;
    }

    const enableTimer = window.setTimeout(() => setEnabled(true), 0);

    const resolve = (target: EventTarget | null): { intent: CursorIntent; label: string } => {
      if (!(target instanceof Element)) {
        return { intent: "default", label: "" };
      }
      const labelled = target.closest<HTMLElement>("[data-cursor]");
      if (labelled?.dataset.cursor) {
        return { intent: "label", label: labelled.dataset.cursor };
      }
      if (target.closest("input, textarea, select")) {
        return { intent: "text", label: "" };
      }
      if (target.closest("canvas")) {
        return { intent: "canvas", label: "" };
      }
      if (target.closest("a, button, [role='tab'], summary, label")) {
        return { intent: "interactive", label: "" };
      }
      return { intent: "default", label: "" };
    };

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        return;
      }
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
      setVisible(true);
      const next = resolve(event.target);
      setIntent(next.intent);
      setLabel(next.label);
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => setVisible(false);

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown, { passive: true });
    window.addEventListener("pointerup", handleUp, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.clearTimeout(enableTimer);
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [prefersReduced, pointerX, pointerY]);

  if (!enabled) {
    return null;
  }

  const labelled = intent === "label";

  const ringScale =
    intent === "text"
      ? 0.5
      : labelled
        ? pressed
          ? 2.4
          : 2.75
        : intent === "interactive"
          ? pressed
            ? 1.15
            : 1.5
          : intent === "canvas"
            ? 1.35
            : pressed
              ? 0.78
              : 1;

  const ringColor = labelled
    ? "rgba(245, 244, 239, 0)"
    : intent === "interactive"
      ? "rgba(255, 107, 94, 0.9)"
      : intent === "canvas"
        ? "rgba(103, 232, 249, 0.85)"
        : "rgba(245, 244, 239, 0.55)";

  const ringFill = labelled
    ? "rgba(245, 244, 239, 0.96)"
    : intent === "interactive"
      ? "rgba(200, 30, 30, 0.14)"
      : intent === "canvas"
        ? "rgba(103, 232, 249, 0.08)"
        : "transparent";

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[80] overflow-hidden">
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: ringScale,
          opacity: visible ? (intent === "text" ? 0.3 : 1) : 0,
        }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 left-0 h-8 w-8 rounded-full"
      >
        <div
          className="h-full w-full rounded-full transition-colors duration-200"
          style={{
            border: `1.5px solid ${ringColor}`,
            backgroundColor: ringFill,
          }}
        />
      </motion.div>

      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{ opacity: visible && labelled ? 1 : 0, scale: labelled ? 1 : 0.6 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 left-0 text-[11px] font-semibold tracking-wide whitespace-nowrap text-[#0A0B0E] uppercase"
      >
        {label}
      </motion.div>

      <motion.div
        style={{
          x: pointerX,
          y: pointerY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: pressed ? 1.5 : intent === "interactive" ? 0.6 : 1,
          opacity: visible && intent !== "text" && !labelled ? 1 : 0,
        }}
        transition={{ duration: 0.12 }}
        className="absolute top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#C81E1E]"
      />
    </div>
  );
}
