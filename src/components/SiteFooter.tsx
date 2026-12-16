import Link from "next/link";
import { ReplayIntroButton } from "@/components/ReplayIntroButton";
import { ZenkaiLogoMark } from "@/components/ZenkaiLogo";
import { siteConfig } from "@/data/site";

const FOOTER_LINKS = [
  { href: "/", label: "Studio Home" },
  { href: "/games/vault-ghost", label: "Vault Ghost" },
  { href: "/apps", label: "Get Apps" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/support", label: "Support & FAQ" },
] as const;

// high-contrast dark editorial colophon closing every route with publisher verification metadata
export function SiteFooter() {
  return (
    <footer className="bg-[#07080B] text-[var(--ink)]">
      <div className="page-wrap py-16 md:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3.5">
              <ZenkaiLogoMark size={38} className="shrink-0" />
              <div>
                <span className="editorial-heading block text-2xl font-semibold tracking-[-0.02em]">
                  {siteConfig.organizationName}
                </span>
                <span className="jp-mark text-xs text-[var(--muted)]" lang="ja">
                  {siteConfig.studioMarkJp}
                </span>
              </div>
            </div>

            <p className="mt-6 max-w-[44ch] text-[16px] leading-relaxed text-[var(--muted)]">
              Independent Android game and mobile software publisher. Official
              developer hub for releases under namespace{" "}
              <code className="code-token rounded-[2px] bg-[var(--surface)] px-1.5 py-0.5 text-[14px] text-[var(--ink)]">
                {siteConfig.packageNamespace}
              </code>{" "}
              and Uptodown handle{" "}
              <code className="code-token rounded-[2px] bg-[var(--surface)] px-1.5 py-0.5 text-[14px] text-[var(--ink)]">
                {siteConfig.uptodownHandle}
              </code>
              .
            </p>

            <div className="mt-8 flex flex-col gap-3 text-[15px] text-[var(--ink)] sm:flex-row sm:gap-8">
              <div>
                <p className="text-[13px] text-[var(--muted)]">Developer contact</p>
                <a
                  href={`mailto:${siteConfig.supportEmail}`}
                  className="editorial-link mt-1 inline-block font-medium text-[var(--ink)]"
                >
                  {siteConfig.supportEmail}
                </a>
              </div>
              <div>
                <p className="text-[13px] text-[var(--muted)]">Uptodown handle</p>
                {siteConfig.uptodownProfileUrl ? (
                  <a
                    href={siteConfig.uptodownProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link mt-1 inline-block font-medium text-[var(--ink)]"
                  >
                    {siteConfig.uptodownHandle}
                  </a>
                ) : (
                  <Link href="/apps" className="editorial-link mt-1 inline-block font-medium text-[var(--ink)]">
                    <code className="code-token">{siteConfig.uptodownHandle}</code>
                  </Link>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <nav aria-label="Footer">
              <ul className="flex flex-col gap-3">
                {FOOTER_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="editorial-heading inline-flex min-h-11 items-center text-[clamp(1.5rem,2.4vw,2.125rem)] font-semibold tracking-[-0.02em] text-[var(--ink)] transition-transform duration-200 hover:translate-x-2 hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 pt-6 text-[13px] text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            Zenkaimaster ({siteConfig.organizationAltName}) / Origin:{" "}
            {siteConfig.locationLabel}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <ReplayIntroButton />
            <p>
              Canonical domain:{" "}
              <code className="code-token text-[var(--ink)]">
                {siteConfig.domainUrl}
              </code>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
