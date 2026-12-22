import Link from "next/link";
import { ReplayIntroButton } from "@/components/ReplayIntroButton";
import { ZenkaiLogoMark } from "@/components/ZenkaiLogo";
import { siteConfig } from "@/data/site";

const FOOTER_GROUPS = [
  {
    title: "Studio",
    links: [
      { href: "/", label: "Studio home" },
      { href: "/games/vault-ghost", label: "Vault Ghost" },
      { href: "/apps", label: "Catalog" },
    ],
  },
  {
    title: "Help",
    links: [
      { href: "/support", label: "Support & contact" },
      { href: "/support#apk-faq", label: "APK install guide" },
      { href: "/privacy", label: "Privacy Policy" },
    ],
  },
] as const;

// colophon closing every route with navigation, publisher identity, and an oversized wordmark
export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-[var(--line)] bg-[var(--footer)] text-[var(--ink)]">
      <div className="page-wrap pt-16 md:pt-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <ZenkaiLogoMark size={44} className="shrink-0" />
              <div>
                <span className="editorial-heading block text-2xl font-semibold">
                  {siteConfig.organizationName}
                </span>
                <span className="jp-mark text-xs text-[var(--muted)]" lang="ja">
                  {siteConfig.studioMarkJp}
                </span>
              </div>
            </div>

            <p className="mt-6 max-w-[42ch] text-[15px] leading-relaxed text-[var(--muted)]">
              Independent Android game and mobile software publisher. Official
              developer hub for releases under{" "}
              <code className="code-token text-[var(--ink)]">{siteConfig.packageNamespace}</code>{" "}
              and Uptodown handle{" "}
              <code className="code-token text-[var(--ink)]">{siteConfig.uptodownHandle}</code>.
            </p>

            <a
              href={`mailto:${siteConfig.supportEmail}`}
              className="editorial-heading mt-8 inline-flex min-h-11 items-center text-[clamp(1.25rem,2vw,1.625rem)] font-semibold text-[var(--ink)] transition-colors hover:text-[var(--accent-text)]"
            >
              {siteConfig.supportEmail}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
            {FOOTER_GROUPS.map((group) => (
              <nav key={group.title} aria-label={`${group.title} links`}>
                <p className="text-[13px] font-medium text-[var(--faint)]">{group.title}</p>
                <ul className="mt-4 flex flex-col gap-1">
                  {group.links.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="inline-flex min-h-10 items-center text-[15px] text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <div className="col-span-2 sm:col-span-1">
              <p className="text-[13px] font-medium text-[var(--faint)]">Publisher</p>
              <dl className="mt-4 flex flex-col gap-3 text-[15px]">
                <div>
                  <dt className="text-[13px] text-[var(--muted)]">Uptodown handle</dt>
                  <dd className="mt-0.5">
                    {siteConfig.uptodownProfileUrl ? (
                      <a
                        href={siteConfig.uptodownProfileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link text-[var(--ink)]"
                      >
                        <code className="code-token">{siteConfig.uptodownHandle}</code>
                      </a>
                    ) : (
                      <code className="code-token text-[var(--ink)]">{siteConfig.uptodownHandle}</code>
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="text-[13px] text-[var(--muted)]">Origin</dt>
                  <dd className="mt-0.5 text-[var(--ink)]">{siteConfig.locationLabel}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        <p aria-hidden="true" className="mega-wordmark mt-16 -mb-[0.06em] md:mt-24">
          {siteConfig.organizationName}
        </p>

        <div className="flex flex-col gap-3 border-t border-[var(--line)] py-6 text-[13px] text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            {siteConfig.organizationName} ({siteConfig.organizationAltName}).{" "}
            <span className="jp-mark" lang="ja">
              {siteConfig.studioMarkJp}
            </span>
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <ReplayIntroButton />
            <p>
              <code className="code-token text-[var(--ink)]">{siteConfig.domainUrl}</code>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
