"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

interface FaqListProps {
  readonly items: readonly FaqItem[];
}

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

// accordion that animates its height open and closed; first answer starts open
export function FaqList({ items }: FaqListProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <ul className="border-t border-[var(--line)]">
      {items.map((item, idx) => {
        const open = openIdx === idx;
        const panelId = `faq-panel-${idx}`;
        const buttonId = `faq-button-${idx}`;
        return (
          <li key={item.question} className="border-b border-[var(--line)]">
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIdx(open ? null : idx)}
                className="group flex min-h-16 w-full items-start justify-between gap-6 py-5 text-left"
              >
                <span
                  className={cn(
                    "text-[17px] leading-snug font-medium transition-colors",
                    open ? "text-[var(--ink)]" : "text-[var(--muted)] group-hover:text-[var(--ink)]"
                  )}
                >
                  {item.question}
                </span>
                <span aria-hidden="true" className="relative mt-2 block h-3 w-3 shrink-0">
                  <span className="absolute top-1/2 left-0 block h-px w-3 bg-[var(--ink)]" />
                  <span
                    className={cn(
                      "absolute top-0 left-1/2 block h-3 w-px bg-[var(--ink)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                      open ? "scale-y-0" : "scale-y-100"
                    )}
                  />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE_EXPO }}
                  className="overflow-hidden"
                >
                  <p className="max-w-[60ch] pb-6 text-[15px] leading-relaxed break-words text-[var(--muted)]">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
