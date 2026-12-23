"use client";

import { useEffect } from "react";

// records where the pointer enters and leaves each .btn, so the hover fill grows from that exact spot
// and shrinks back toward the exit point; sized to reach the farthest corner from there
export function ButtonFx() {
  useEffect(() => {
    const place = (button: HTMLElement, event: PointerEvent) => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const reach = Math.hypot(Math.max(x, rect.width - x), Math.max(y, rect.height - y));
      button.style.setProperty("--btn-x", `${x}px`);
      button.style.setProperty("--btn-y", `${y}px`);
      button.style.setProperty("--btn-size", `${Math.ceil(reach * 2 + 6)}px`);
    };

    const buttonFrom = (target: EventTarget | null) =>
      target instanceof Element ? target.closest<HTMLElement>(".btn") : null;

    const handleOver = (event: PointerEvent) => {
      const button = buttonFrom(event.target);
      if (!button || event.pointerType !== "mouse") {
        return;
      }
      const from = event.relatedTarget;
      if (from instanceof Node && button.contains(from)) {
        return;
      }
      place(button, event);
    };

    const handleOut = (event: PointerEvent) => {
      const button = buttonFrom(event.target);
      if (!button || event.pointerType !== "mouse") {
        return;
      }
      const to = event.relatedTarget;
      if (to instanceof Node && button.contains(to)) {
        return;
      }
      place(button, event);
    };

    document.addEventListener("pointerover", handleOver, { passive: true });
    document.addEventListener("pointerout", handleOut, { passive: true });
    return () => {
      document.removeEventListener("pointerover", handleOver);
      document.removeEventListener("pointerout", handleOut);
    };
  }, []);

  return null;
}
