"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

type CursorIntent = "default" | "interactive" | "canvas" | "text";

// desktop precision circle cursor reacting smoothly to buttons, links, tabs, and game canvases
export function StudioCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [intent, setIntent] = useState<CursorIntent>("default");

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

    const resolveIntent = (target: EventTarget | null): CursorIntent => {
      if (!(target instanceof Element)) {
        return "default";
      }
      if (target.closest("input, textarea, select")) {
        return "text";
      }
      if (target.closest("canvas")) {
        return "canvas";
      }
      if (target.closest("a, button, [role='tab'], summary, label")) {
        return "interactive";
      }
      return "default";
    };

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        return;
      }
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
      setVisible(true);
      setIntent(resolveIntent(event.target));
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

  const ringScale =
    intent === "text"
      ? 0.5
      : intent === "interactive"
        ? pressed
          ? 1.15
          : 1.5
        : intent === "canvas"
          ? 1.35
          : pressed
            ? 0.78
            : 1;

  const ringColor =
    intent === "interactive"
      ? "rgba(248, 113, 113, 0.9)"
      : intent === "canvas"
        ? "rgba(56, 189, 248, 0.85)"
        : "rgba(242, 242, 237, 0.55)";

  const ringFill =
    intent === "interactive"
      ? "rgba(200, 30, 30, 0.14)"
      : intent === "canvas"
        ? "rgba(56, 189, 248, 0.08)"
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
        transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 left-0 h-8 w-8 rounded-full"
      >
        <div
          className="h-full w-full rounded-full transition-colors duration-150"
          style={{
            border: `1.5px solid ${ringColor}`,
            backgroundColor: ringFill,
          }}
        />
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
          opacity: visible && intent !== "text" ? 1 : 0,
        }}
        transition={{ duration: 0.12 }}
        className="absolute top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#C81E1E]"
      />
    </div>
  );
}
