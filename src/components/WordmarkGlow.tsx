"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface WordmarkGlowProps {
  readonly text: string;
  readonly className?: string;
}

// oversized wordmark with a crimson light that follows the cursor while it is anywhere over the
// wordmark's area; the light is clipped to the glyphs, so only the letters near the cursor glow
export function WordmarkGlow({ text, className }: WordmarkGlowProps) {
  const baseRef = useRef<HTMLSpanElement | null>(null);
  const glowRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const base = baseRef.current;
    const glow = glowRef.current;
    const textNode = base?.firstChild;
    if (!base || !glow || !(textNode instanceof Text)) {
      return;
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const range = document.createRange();
    range.selectNodeContents(textNode);
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let active = false;
    let raf = 0;

    const paint = () => {
      glow.style.setProperty("--mx", `${current.x}px`);
      glow.style.setProperty("--my", `${current.y}px`);
    };

    const tick = () => {
      current.x += (target.x - current.x) * 0.2;
      current.y += (target.y - current.y) * 0.2;
      paint();
      if (Math.abs(target.x - current.x) > 0.3 || Math.abs(target.y - current.y) > 0.3) {
        raf = window.requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const setActive = (next: boolean) => {
      if (next === active) {
        return;
      }
      active = next;
      if (next) {
        glow.dataset.active = "";
      } else {
        delete glow.dataset.active;
      }
    };

    const handleMove = (event: PointerEvent) => {
      // the area is the painted text itself (taller than the tight line box), with a little breathing room
      const area = range.getBoundingClientRect();
      const margin = area.height * 0.08;
      const inside =
        event.clientX >= area.left - margin &&
        event.clientX <= area.right + margin &&
        event.clientY >= area.top - margin &&
        event.clientY <= area.bottom + margin;
      if (!inside) {
        setActive(false);
        return;
      }
      const box = base.getBoundingClientRect();
      target.x = event.clientX - box.left;
      target.y = event.clientY - box.top;
      if (!active || reduced) {
        // light up right where the cursor came in, then glide from there
        current.x = target.x;
        current.y = target.y;
        paint();
      } else if (!raf) {
        raf = window.requestAnimationFrame(tick);
      }
      setActive(true);
    };

    const handleLeave = () => setActive(false);

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [text]);

  return (
    <div aria-hidden="true" className={cn("relative", className)}>
      <span ref={baseRef} className="mega-wordmark -mb-[0.06em] block">
        {text}
      </span>
      <span ref={glowRef} className="mega-wordmark wordmark-glow pointer-events-none absolute inset-0 block">
        {text}
      </span>
    </div>
  );
}
