"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface PolicyTocProps {
  readonly sections: readonly { readonly id: string; readonly label: string }[];
}

// contents list that follows the reader, highlighting the section currently on screen
export function PolicyToc({ sections }: PolicyTocProps) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "");

  useEffect(() => {
    const nodes = sections
      .map((section) => document.getElementById(section.id))
      .filter((node): node is HTMLElement => Boolean(node));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px" }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav aria-label="Policy contents">
      <p className="text-[12px] text-[var(--faint)]">Contents</p>
      <ol className="mt-4 border-l border-[var(--line)]">
        {sections.map((section, idx) => {
          const active = section.id === activeId;
          return (
            <li key={section.id} className="relative">
              {active && (
                <motion.span
                  layoutId="policy-toc-mark"
                  transition={{ type: "spring", duration: 0.5, bounce: 0 }}
                  aria-hidden="true"
                  className="absolute inset-y-1 -left-px w-[2px] bg-[var(--accent)]"
                />
              )}
              <a
                href={`#${section.id}`}
                aria-current={active ? "location" : undefined}
                className={cn(
                  "flex min-h-10 items-center gap-3 pl-4 text-[14px] transition-colors",
                  active ? "text-[var(--ink)]" : "text-[var(--muted)] hover:text-[var(--ink)]"
                )}
              >
                <span className="index-label text-[11px]">0{idx + 1}</span>
                {section.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
