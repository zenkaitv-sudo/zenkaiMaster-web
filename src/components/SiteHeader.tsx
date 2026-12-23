"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { ZenkaiLogoMark } from "@/components/ZenkaiLogo";
import { RollLabel, StatusText, getAppDestination, getAppWorld } from "@/components/ui";
import { ZENKAI_CATALOG } from "@/data/catalog";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/apps", label: "Catalog" },
  { href: "/support", label: "Support" },
  { href: "/privacy", label: "Privacy" },
] as const;

const EASE_IN_OUT: [number, number, number, number] = [0.76, 0, 0.24, 1];
const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

// fixed bar that tucks away while scrolling down, with a games menu that previews each release
export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [gamesOpen, setGamesOpen] = useState(false);
  const [previewId, setPreviewId] = useState<string>(ZENKAI_CATALOG[0].id);
  const [scrolled, setScrolled] = useState(false);
  const [tucked, setTucked] = useState(false);
  const lastY = useRef(0);
  const closeTimer = useRef<number | null>(null);

  const isRouteActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };
  const onReleasePage = ZENKAI_CATALOG.some((app) => app.detailRoute && pathname.startsWith(app.detailRoute));

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      window.cancelAnimationFrame(raf);
      raf = window.requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 40);
        if (y > 160 && y > lastY.current + 6) {
          setTucked(true);
          setGamesOpen(false);
        } else if (y < lastY.current - 6 || y <= 160) {
          setTucked(false);
        }
        lastY.current = y;
      });
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setGamesOpen(false);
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

  const openGames = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
    }
    setGamesOpen(true);
  };
  const closeGamesSoon = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
    }
    closeTimer.current = window.setTimeout(() => setGamesOpen(false), 160);
  };

  const previewApp = ZENKAI_CATALOG.find((app) => app.id === previewId) ?? ZENKAI_CATALOG[0];
  const previewWorld = getAppWorld(previewApp.id);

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
            (scrolled || gamesOpen) && !menuOpen ? "opacity-100" : "opacity-0"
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
              className="shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-12 group-hover:scale-110"
            />
            <span className="editorial-heading text-[18px] font-semibold">{siteConfig.organizationName}</span>
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              <li onMouseEnter={openGames} onMouseLeave={closeGamesSoon}>
                <button
                  type="button"
                  aria-expanded={gamesOpen}
                  aria-controls="games-menu"
                  onClick={() => setGamesOpen((prev) => !prev)}
                  className={cn(
                    "inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium transition-colors",
                    gamesOpen || onReleasePage ? "text-[var(--ink)]" : "text-[var(--muted)] hover:text-[var(--ink)]"
                  )}
                >
                  {onReleasePage && (
                    <motion.span
                      layoutId="nav-active-mark"
                      transition={{ type: "spring", duration: 0.5, bounce: 0 }}
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-[1px] bg-[var(--accent)]"
                    />
                  )}
                  <span>Games</span>
                  <ChevronDown
                    size={15}
                    aria-hidden="true"
                    className={cn("transition-transform duration-300", gamesOpen && "rotate-180")}
                  />
                </button>
              </li>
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
              href="/apps#downloads"
              onClick={() => setMenuOpen(false)}
              className="btn btn-light btn-sm hidden lg:inline-flex"
            >
              <RollLabel>Downloads</RollLabel>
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

        <AnimatePresence>
          {gamesOpen && (
            <motion.div
              id="games-menu"
              onMouseEnter={openGames}
              onMouseLeave={closeGamesSoon}
              initial={{ opacity: 0, y: -10, clipPath: "inset(0 0 100% 0)" }}
              animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
              exit={{ opacity: 0, y: -6, clipPath: "inset(0 0 100% 0)" }}
              transition={{ duration: 0.45, ease: EASE_EXPO }}
              className="absolute inset-x-0 top-full hidden border-b border-[var(--line)] bg-[rgba(10,11,14,0.94)] backdrop-blur-xl lg:block"
            >
              <div className="page-wrap grid grid-cols-12 gap-8 py-8">
                <ul className="col-span-6 grid grid-cols-2 gap-2">
                  {ZENKAI_CATALOG.map((app) => {
                    const world = getAppWorld(app.id);
                    const active = previewId === app.id;
                    return (
                      <li key={app.id}>
                        <Link
                          href={getAppDestination(app)}
                          onMouseEnter={() => setPreviewId(app.id)}
                          onFocus={() => setPreviewId(app.id)}
                          onClick={() => setGamesOpen(false)}
                          className={cn(
                            "group relative isolate flex items-center gap-4 overflow-hidden rounded-2xl border p-3 pr-4 transition-colors duration-300",
                            active ? "border-[var(--line-strong)]" : "border-transparent"
                          )}
                        >
                          <span
                            aria-hidden="true"
                            className={cn(
                              "absolute inset-0 -z-10 transition-opacity duration-500",
                              active ? "opacity-100" : "opacity-0"
                            )}
                            style={{ background: `linear-gradient(110deg, ${world.bg}, transparent 85%)` }}
                          />
                          {app.icon && (
                            <Image
                              src={app.icon}
                              alt=""
                              width={52}
                              height={52}
                              className="h-[52px] w-[52px] shrink-0 rounded-[14px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-6 group-hover:scale-110"
                            />
                          )}
                          <span className="min-w-0">
                            <span className="block text-[16px] font-semibold text-[var(--ink)]">{app.name}</span>
                            <span className="block text-[13px]" style={{ color: world.accent }}>
                              {world.kind}
                            </span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                  <li className="col-span-2 pt-2">
                    <Link
                      href="/apps"
                      onClick={() => setGamesOpen(false)}
                      className="link-draw inline-flex min-h-11 items-center px-3 text-[14px] text-[var(--muted)] hover:text-[var(--ink)]"
                    >
                      See the full catalog and downloads
                    </Link>
                  </li>
                </ul>

                <div className="col-span-6">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={previewApp.id}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.35, ease: EASE_EXPO }}
                      className="relative aspect-[1024/500] overflow-hidden rounded-2xl ring-1 ring-[rgba(255,255,255,0.08)]"
                      style={{ backgroundColor: previewWorld.bg }}
                    >
                      {previewApp.featureGraphic && (
                        <Image src={previewApp.featureGraphic} alt="" fill sizes="45vw" className="object-cover" />
                      )}
                      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-[linear-gradient(0deg,rgba(0,0,0,0.8),transparent)] px-5 pt-12 pb-4">
                        <span className="max-w-[36ch] text-[14px] leading-snug text-white/90">{previewWorld.tagline}</span>
                        <StatusText status={previewApp.status} className="shrink-0 text-[12px] text-white/80" />
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="site-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: EASE_IN_OUT }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-[var(--bg)] lg:hidden"
          >
            <nav aria-label="Site menu" className="page-wrap flex flex-1 flex-col justify-center pt-[calc(var(--header-h)+1rem)] pb-6">
              <p className="text-[12px] text-[var(--faint)]">Games</p>
              <ul className="mt-3 grid grid-cols-2 gap-2">
                {ZENKAI_CATALOG.map((app, idx) => (
                  <li key={app.id} className="overflow-hidden">
                    <motion.div
                      initial={{ y: "110%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      exit={{ y: "110%", opacity: 0 }}
                      transition={{ duration: 0.7, delay: 0.15 + idx * 0.05, ease: EASE_EXPO }}
                    >
                      <Link
                        href={getAppDestination(app)}
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-3 rounded-xl border border-[var(--line)] p-2.5"
                      >
                        {app.icon && (
                          <Image src={app.icon} alt="" width={40} height={40} className="h-10 w-10 rounded-[11px]" />
                        )}
                        <span className="text-[14px] leading-tight font-semibold text-[var(--ink)]">{app.name}</span>
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
              <ul className="mt-8 flex flex-col gap-1">
                {[{ href: "/", label: "Studio" }, ...NAV_ITEMS].map((item, idx) => {
                  const active = isRouteActive(item.href);
                  return (
                    <li key={item.href} className="overflow-hidden">
                      <motion.div
                        initial={{ y: "110%" }}
                        animate={{ y: "0%" }}
                        exit={{ y: "110%" }}
                        transition={{ duration: 0.8, delay: 0.3 + idx * 0.06, ease: EASE_EXPO }}
                      >
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          onClick={() => setMenuOpen(false)}
                          className={cn(
                            "type-poster flex items-baseline gap-4 py-1 text-[clamp(2.75rem,13vw,5.5rem)]",
                            active ? "text-[var(--ink)]" : "text-outline"
                          )}
                        >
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
