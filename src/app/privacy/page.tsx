import type { Metadata } from "next";
import Link from "next/link";
import { EditorialMaskHeading, EditorialRevealRow } from "@/components/ScrollPrimitives";
import { siteConfig } from "@/data/site";
import { VAULT_GHOST_DETAILS } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Privacy Policy: Offline-First & Minimal Permissions",
  description:
    "Official privacy policy for Zenkaimaster applications under package namespace com.zenkaimaster.*, including Vault Ghost, Stack or Stop, and Manga.",
};

const POLICY_SECTIONS = [
  { id: "scope", label: "Publisher & Scope" },
  { id: "no-ads", label: "Zero Ads & Zero Tracking" },
  { id: "local-storage", label: "Local-Only Storage" },
  { id: "permissions", label: "App Permissions Breakdown" },
  { id: "age-safety", label: "Age Rating & Safety" },
  { id: "contact", label: "Contact & Data Inquiries" },
] as const;

// uptodown and google play compliant privacy policy for com.zenkaimaster.* software
export default function PrivacyPage() {
  return (
    <section className="bg-[var(--bg)] pt-12 pb-20 sm:pt-16 sm:pb-28">
      <div className="page-wrap">
        <div className="grid grid-cols-1 gap-6 pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h1 className="type-display font-bold text-[var(--ink)]">
              Privacy Policy
            </h1>
            <p className="editorial-prose type-lead mt-5 text-[var(--muted)]">
              How {siteConfig.organizationName} handles device permissions, local
              save state, and user privacy across applications under{" "}
              <code className="code-token rounded-[2px] bg-[var(--surface)] px-1.5 py-0.5 text-[0.88em] text-[var(--ink)]">
                {siteConfig.packageNamespace}
              </code>
              .
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-[14px] font-medium text-[var(--muted)]">Effective date</p>
            <p className="mt-1 tabular-nums text-[16px] font-semibold text-[var(--ink)]">
              {siteConfig.privacyPolicyEffectiveDate}
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <nav
              aria-label="Policy contents"
              className="bg-[var(--surface)] p-6 lg:sticky lg:top-24"
            >
              <h2 className="editorial-heading text-lg font-semibold text-[var(--ink)]">
                Contents
              </h2>
              <ol className="mt-4 flex flex-col gap-2.5 text-[15px]">
                {POLICY_SECTIONS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="editorial-link inline-flex min-h-9 items-center font-medium text-[var(--ink)]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ol>

              <div className="mt-6 pt-4 text-[14px] text-[var(--muted)]">
                <p>Publisher: {siteConfig.organizationName}</p>
                <p className="mt-1">
                  Uptodown handle:{" "}
                  <code className="code-token text-[var(--ink)]">
                    {siteConfig.uptodownHandle}
                  </code>
                </p>
              </div>
            </nav>
          </aside>

          <div className="flex flex-col gap-12 lg:col-span-8">
            <EditorialRevealRow>
              <section id="scope" className="editorial-prose">
                <EditorialMaskHeading>
                  <h2 className="editorial-heading text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-3xl">
                    Publisher &amp; Scope
                  </h2>
                </EditorialMaskHeading>
                <p className="mt-4 text-[16px] leading-relaxed text-[var(--ink)]">
                  This Privacy Policy governs mobile games and software applications
                  published by <strong>{siteConfig.organizationName}</strong> (also
                  referenced as {siteConfig.organizationAltName}, Uptodown developer
                  profile{" "}
                  <code className="code-token text-[14px]">
                    {siteConfig.uptodownHandle}
                  </code>
                  ), specifically applications distributed under the Android package
                  namespace{" "}
                  <code className="code-token text-[14px]">
                    {siteConfig.packageNamespace}
                  </code>
                  , including <strong>Vault Ghost</strong> (
                  <code className="code-token text-[14px]">
                    {VAULT_GHOST_DETAILS.packageId}
                  </code>
                  ), <strong>Stack or Stop</strong> (
                  <code className="code-token text-[14px]">
                    com.zenkaimaster.stackorstop
                  </code>
                  ), and <strong>Manga / Zen Manga</strong> (
                  <code className="code-token text-[14px]">com.zenkaimaster.manga</code>
                  ).
                </p>
              </section>
            </EditorialRevealRow>

            <EditorialRevealRow delay={0.04}>
              <section id="no-ads" className="editorial-prose">
                <EditorialMaskHeading>
                  <h2 className="editorial-heading text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-3xl">
                    Zero Ad SDKs &amp; Zero Behavioral Tracking
                  </h2>
                </EditorialMaskHeading>
                <p className="mt-4 text-[16px] leading-relaxed text-[var(--ink)]">
                  Zenkaimaster software is built without advertising SDKs, third-party
                  attribution trackers, device-fingerprinting libraries, or behavioral
                  profiling. We do not sell, rent, broker, or transmit personal user
                  information to advertisers or data brokers.
                </p>
                <ul className="mt-4 space-y-2 text-[16px] leading-relaxed text-[var(--ink)]">
                  <li className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-text)]"
                    />
                    <span>
                      <strong>No account required to play:</strong> Vault Ghost and Stack
                      or Stop launch immediately offline without sign-in, email capture,
                      or cloud profiles.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-text)]"
                    />
                    <span>
                      <strong>No crash or usage beacons in offline titles:</strong>{" "}
                      Vault Ghost and Stack or Stop declare zero internet permissions
                      and cannot open outbound network connections.
                    </span>
                  </li>
                </ul>
              </section>
            </EditorialRevealRow>

            <EditorialRevealRow delay={0.06}>
              <section id="local-storage" className="editorial-prose">
                <EditorialMaskHeading>
                  <h2 className="editorial-heading text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-3xl">
                    Local-Only Save Storage
                  </h2>
                </EditorialMaskHeading>
                <p className="mt-4 text-[16px] leading-relaxed text-[var(--ink)]">
                  Gameplay progress (including cleared stages, star ratings, Vault
                  Coins, Daily Vault Heist completions, Endless Vault high floors,
                  unlocked Nyx suits, audio preferences, and haptic settings) is stored
                  strictly inside your device&apos;s private application storage.
                </p>
                <p className="mt-4 text-[16px] leading-relaxed text-[var(--ink)]">
                  In <code className="code-token text-[14px]">AndroidManifest.xml</code>
                  , both Vault Ghost and Manga explicitly set{" "}
                  <code className="code-token text-[14px]">
                    android:allowBackup=&quot;false&quot;
                  </code>{" "}
                  so local save state is not automatically replicated to external cloud
                  backup services. You can reset progress inside Vault Ghost&apos;s
                  Settings &amp; About screen or clear app storage via Android system
                  settings.
                </p>
              </section>
            </EditorialRevealRow>

            <EditorialRevealRow delay={0.08}>
              <section id="permissions" className="editorial-prose">
                <EditorialMaskHeading>
                  <h2 className="editorial-heading text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-3xl">
                    Minimal Device Permissions Breakdown
                  </h2>
                </EditorialMaskHeading>
                <p className="mt-4 text-[16px] leading-relaxed text-[var(--muted)]">
                  Each application declares only the permissions strictly required for
                  its visible user features:
                </p>

                <div className="mt-6 overflow-x-auto bg-[var(--surface)] p-5 sm:p-6">
                  <table className="spec-table w-full border-collapse text-left text-[15px]">
                    <caption className="sr-only">
                      Declared permissions and data scope per Zenkaimaster application
                    </caption>
                    <thead>
                      <tr className="text-[13px] text-[var(--muted)]">
                        <th scope="col" className="pb-3 pr-4 font-semibold">
                          Application
                        </th>
                        <th scope="col" className="pb-3 pr-4 font-semibold">
                          Declared Permissions
                        </th>
                        <th scope="col" className="pb-3 font-semibold">
                          Purpose &amp; Storage Scope
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row" className="py-4 pr-4 font-semibold text-[var(--ink)]">
                          Vault Ghost
                          <div className="mt-1">
                            <code className="code-token text-[12px] font-normal text-[var(--muted)]">
                              {VAULT_GHOST_DETAILS.packageId}
                            </code>
                          </div>
                        </th>
                        <td className="py-4 pr-4">
                          <code className="code-token text-[13px] text-[var(--ink)]">
                            android.permission.VIBRATE
                          </code>
                        </td>
                        <td className="py-4 text-[14px] leading-relaxed text-[var(--ink)]">
                          Optional tactile feedback for stealth events (toggleable in
                          Settings). 100% offline; zero network, storage, camera, or
                          location permissions.
                        </td>
                      </tr>
                      <tr>
                        <th scope="row" className="py-4 pr-4 font-semibold text-[var(--ink)]">
                          Stack or Stop
                          <div className="mt-1">
                            <code className="code-token text-[12px] font-normal text-[var(--muted)]">
                              com.zenkaimaster.stackorstop
                            </code>
                          </div>
                        </th>
                        <td className="py-4 pr-4">
                          <code className="code-token text-[13px] text-[var(--ink)]">
                            android.permission.VIBRATE
                          </code>
                        </td>
                        <td className="py-4 text-[14px] leading-relaxed text-[var(--ink)]">
                          Optional haptic feedback during floor drops and checkpoints.
                          100% offline with zero network permission, zero ads, and
                          zero in-app purchases; save state remains on device.
                        </td>
                      </tr>
                      <tr>
                        <th scope="row" className="py-4 pr-4 font-semibold text-[var(--ink)]">
                          Manga (Zen Manga)
                          <div className="mt-1">
                            <code className="code-token text-[12px] font-normal text-[var(--muted)]">
                              com.zenkaimaster.manga
                            </code>
                          </div>
                        </th>
                        <td className="py-4 pr-4">
                          <code className="code-token text-[13px] text-[var(--ink)]">
                            android.permission.INTERNET
                          </code>
                        </td>
                        <td className="py-4 text-[14px] leading-relaxed text-[var(--ink)]">
                          Fetches manga chapters and metadata requested by the user.
                          Library shelves, offline chapters, and reading streaks stay
                          in local device AsyncStorage.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>
            </EditorialRevealRow>

            <EditorialRevealRow delay={0.08}>
              <section id="age-safety" className="editorial-prose">
                <EditorialMaskHeading>
                  <h2 className="editorial-heading text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-3xl">
                    Age Rating &amp; Family Suitability
                  </h2>
                </EditorialMaskHeading>
                <p className="mt-4 text-[16px] leading-relaxed text-[var(--ink)]">
                  Vault Ghost is designed for Everyone / All Ages, featuring stylized
                  top-down stealth mechanics and cartoon stun gadgets with no blood,
                  gore, chat, or in-app purchases. Because Vault Ghost collects zero
                  personal data and operates strictly offline, no personal information
                  from children or adults is collected or transmitted.
                </p>
                <p className="mt-4 text-[16px] leading-relaxed text-[var(--ink)]">
                  Manga includes a Safe Mode filter enabled by default with an explicit
                  age-consent confirmation before changing filtering settings.
                </p>
              </section>
            </EditorialRevealRow>

            <EditorialRevealRow delay={0.1}>
              <section id="contact" className="editorial-prose bg-[var(--surface)] p-6 sm:p-8">
                <h2 className="editorial-heading text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)]">
                  Contact &amp; Privacy Inquiries
                </h2>
                <p className="mt-3 text-[16px] leading-relaxed text-[var(--ink)]">
                  Questions about permissions, APK verification, or deletion of
                  voluntary support emails can be sent directly to{" "}
                  <a
                    href={`mailto:${siteConfig.supportEmail}`}
                    className="editorial-link font-semibold text-[var(--ink)]"
                  >
                    {siteConfig.supportEmail}
                  </a>{" "}
                  or submitted through our{" "}
                  <Link href="/support" className="editorial-link font-semibold text-[var(--ink)]">
                    Support &amp; Contact page
                  </Link>
                  .
                </p>
              </section>
            </EditorialRevealRow>
          </div>
        </div>
      </div>
    </section>
  );
}
