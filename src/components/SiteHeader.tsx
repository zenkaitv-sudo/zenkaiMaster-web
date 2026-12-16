"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { ZenkaiLogoMark } from "@/components/ZenkaiLogo";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Studio" },
  { href: "/games/vault-ghost", label: "Vault Ghost" },
  { href: "/apps", label: "Catalog" },
  { href: "/privacy", label: "Privacy" },
  { href: "/support", label: "Support" },
] as const;

// top navigation bar shifting surface tone softly when scrolled past the top margin
export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  const isRouteActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    const onScroll = () => {
      setHasScrolled(window.scrollY > 24);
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
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 transition-colors duration-200",
        hasScrolled ? "bg-[var(--surface)]" : "bg-[var(--bg)]"
      )}
    >
      <div className="page-wrap flex min-h-[72px] items-center justify-between gap-4 py-3">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="group inline-flex min-h-11 items-center gap-3 rounded-[2px] text-[var(--ink)] no-underline"
        >
          <ZenkaiLogoMark
            size={32}
            className="shrink-0 transition-transform duration-200 group-hover:scale-105"
          />
          <span className="flex flex-col leading-none">
            <span className="editorial-heading text-lg font-semibold tracking-[-0.02em]">
              {siteConfig.organizationName}
            </span>
            <span className="jp-mark mt-0.5 text-[10px] text-[var(--muted)]" lang="ja">
              {siteConfig.studioMarkJp}
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "press-target inline-flex min-h-11 items-center px-3.5 text-[15px] font-medium transition-colors",
                      active
                        ? "text-[var(--ink)] underline decoration-[var(--accent-text)] decoration-2 underline-offset-[6px]"
                        : "text-[var(--muted)] hover:text-[var(--ink)]"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            href="/apps"
            className="press-target ml-3 inline-flex min-h-11 items-center rounded-[2px] bg-[var(--ink)] px-4 text-[14px] font-semibold text-[var(--bg)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
          >
            Get apps
          </Link>
        </nav>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-primary-menu"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="press-target inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-[2px] border border-[var(--border-strong)] px-3 text-[14px] font-medium text-[var(--ink)] md:hidden"
        >
          {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          <span>{menuOpen ? "Close" : "Menu"}</span>
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-primary-menu"
          aria-label="Mobile"
          className="bg-[var(--surface)] py-4 md:hidden"
        >
          <ul className="page-wrap flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "flex min-h-12 items-center justify-between rounded-[2px] px-3 text-[16px] font-medium",
                      active
                        ? "bg-[var(--bg)] text-[var(--ink)] underline decoration-[var(--accent-text)] decoration-2 underline-offset-4"
                        : "text-[var(--ink)] hover:bg-[var(--bg)]"
                    )}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span className="text-[13px] font-semibold text-[var(--accent-text)]">
                        Current
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
            <li className="pt-2">
              <Link
                href="/apps"
                onClick={() => setMenuOpen(false)}
                className="press-target flex min-h-12 items-center justify-center rounded-[2px] bg-[var(--ink)] px-4 text-[15px] font-semibold text-[var(--bg)]"
              >
                Get apps
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
