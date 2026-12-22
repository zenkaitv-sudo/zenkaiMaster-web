"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ZenkaiLogoMark } from "@/components/ZenkaiLogo";
import { RollLabel } from "@/components/ui";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Studio" },
  { href: "/games/vault-ghost", label: "Vault Ghost" },
  { href: "/apps", label: "Catalog" },
  { href: "/support", label: "Support" },
  { href: "/privacy", label: "Privacy" },
] as const;

const EASE_IN_OUT: [number, number, number, number] = [0.76, 0, 0.24, 1];
const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

// fixed bar that tucks away while scrolling down and returns on the way up
export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [tucked, setTucked] = useState(false);
  const lastY = useRef(0);

  const isRouteActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      window.cancelAnimationFrame(raf);
      raf = window.requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 40);
        if (y > 160 && y > lastY.current + 6) {
          setTucked(true);
        } else if (y < lastY.current - 6 || y <= 160) {
          setTucked(false);
        }
        lastY.current = y;
      });
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          tucked && !menuOpen ? "-translate-y-full" : "translate-y-0"
        )}
      >
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-0 -z-10 border-b border-[var(--line)] bg-[rgba(10,11,14,0.82)] backdrop-blur-xl transition-opacity duration-500",
            scrolled && !menuOpen ? "opacity-100" : "opacity-0"
          )}
        />
        <div className="page-wrap flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="group inline-flex min-h-11 items-center gap-3 text-[var(--ink)]"
          >
            <ZenkaiLogoMark
              size={34}
              className="shrink-0 transition-transform duration-500 group-hover:rotate-90"
            />
            <span className="editorial-heading text-[18px] font-semibold">
              {siteConfig.organizationName}
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {NAV_ITEMS.map((item) => {
                const active = isRouteActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "inline-flex min-h-11 items-center gap-2 text-[15px] font-medium transition-colors",
                        active ? "text-[var(--ink)]" : "text-[var(--muted)] hover:text-[var(--ink)]"
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="nav-active-mark"
                          transition={{ type: "spring", duration: 0.5, bounce: 0 }}
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-[1px] bg-[var(--accent)]"
                        />
                      )}
                      <RollLabel>{item.label}</RollLabel>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/games/vault-ghost"
              onClick={() => setMenuOpen(false)}
              className="btn btn-light btn-sm hidden lg:inline-flex"
            >
              <RollLabel>Get Vault Ghost</RollLabel>
            </Link>
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex min-h-11 items-center gap-3 rounded-full px-1 text-[15px] font-medium text-[var(--ink)] lg:hidden"
            >
              <span>{menuOpen ? "Close" : "Menu"}</span>
              <span aria-hidden="true" className="relative block h-3 w-6">
                <span
                  className={cn(
                    "absolute left-0 block h-[1.5px] w-6 bg-current transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                    menuOpen ? "top-1.5 rotate-45" : "top-0"
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 block h-[1.5px] w-6 bg-current transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                    menuOpen ? "top-1.5 -rotate-45" : "top-3"
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="site-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: EASE_IN_OUT }}
            className="fixed inset-0 z-40 flex flex-col bg-[var(--bg)] lg:hidden"
          >
            <nav aria-label="Site menu" className="page-wrap flex flex-1 flex-col justify-center pt-[var(--header-h)]">
              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item, idx) => {
                  const active = isRouteActive(item.href);
                  return (
                    <li key={item.href} className="overflow-hidden">
                      <motion.div
                        initial={{ y: "110%" }}
                        animate={{ y: "0%" }}
                        exit={{ y: "110%" }}
                        transition={{ duration: 0.8, delay: 0.18 + idx * 0.06, ease: EASE_EXPO }}
                      >
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          onClick={() => setMenuOpen(false)}
                          className={cn(
                            "type-poster flex items-baseline gap-4 py-1 text-[clamp(3rem,15vw,6rem)]",
                            active ? "text-[var(--ink)]" : "text-outline"
                          )}
                        >
                          <span className="index-label translate-y-[-0.6em] text-[13px] normal-case">
                            0{idx + 1}
                          </span>
                          {item.label}
                        </Link>
                      </motion.div>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
              className="page-wrap flex flex-wrap items-end justify-between gap-4 border-t border-[var(--line)] py-6 text-[14px] text-[var(--muted)]"
            >
              <a href={`mailto:${siteConfig.supportEmail}`} className="text-[var(--ink)]">
                {siteConfig.supportEmail}
              </a>
              <span className="jp-mark" lang="ja">
                {siteConfig.studioMarkJp}
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
