import type { Metadata } from "next";
import Link from "next/link";
import { SplitText } from "@/components/Kinetic";
import { PolicyToc } from "@/components/PolicyToc";
import { IntroReveal } from "@/components/ScrollPrimitives";
import { siteConfig } from "@/data/site";
import { VAULT_GHOST_DETAILS } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Privacy Policy: Offline-First & Minimal Permissions",
  description:
    "Official privacy policy for Zenkaimaster applications under package namespace com.zenkaimaster.*, including Vault Ghost, Stack or Stop, and Manga.",
};

const POLICY_SECTIONS = [
  { id: "scope", label: "Publisher and scope" },
  { id: "no-ads", label: "No ads, no tracking" },
  { id: "local-storage", label: "Local-only storage" },
  { id: "permissions", label: "Permissions by app" },
  { id: "age-safety", label: "Age rating and safety" },
  { id: "contact", label: "Contact and data requests" },
] as const;

const PERMISSION_ROWS = [
  {
    name: "Vault Ghost",
    packageId: VAULT_GHOST_DETAILS.packageId,
    permission: "android.permission.VIBRATE",
    purpose:
      "Optional tactile feedback for stealth events (toggleable in Settings). 100% offline; zero network, storage, camera, or location permissions.",
  },
  {
    name: "Stack or Stop",
    packageId: "com.zenkaimaster.stackorstop",
    permission: "android.permission.VIBRATE",
    purpose:
      "Optional haptic feedback during floor drops and checkpoints. 100% offline with zero network permission, zero ads, and zero in-app purchases; save state remains on device.",
  },
  {
    name: "Manga (Zen Manga)",
    packageId: "com.zenkaimaster.manga",
    permission: "android.permission.INTERNET",
    purpose:
      "Fetches manga chapters and metadata requested by the user. Library shelves, offline chapters, and reading streaks stay in local device AsyncStorage.",
  },
  {
    name: "Frostpine Plow (coming soon)",
    packageId: "com.frostpine.plow",
    permission: "android.permission.INTERNET, android.permission.VIBRATE",
    purpose:
      "INTERNET is a standard permission of the game's built-in web engine; the game runs fully offline from files inside the app and does not send or receive your data. VIBRATE gives short vibrations on button presses. Coins, unlocked towns, upgrades and settings stay in private app storage on the device.",
  },
] as const;

const sectionHeading = "type-h3 text-[var(--ink)]";
const bodyText = "mt-4 text-[16px] leading-[1.75] text-[var(--ink)]/90";

// uptodown and google play compliant privacy policy for com.zenkaimaster.* software
export default function PrivacyPage() {
  return (
    <div className="pb-[clamp(6rem,12vw,10rem)]">
      <header className="page-wrap pt-[calc(var(--header-h)+3rem)] sm:pt-[calc(var(--header-h)+5rem)]">
        <SplitText
          as="h1"
          trigger="intro"
          text={"Privacy\npolicy"}
          className="type-poster text-[clamp(4.5rem,14vw,13rem)] text-[var(--ink)]"
        />
        <IntroReveal delay={0.25}>
          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[var(--line)] pt-6 lg:grid-cols-12">
            <p className="type-lead max-w-[52ch] text-[var(--muted)] lg:col-span-8">
              How {siteConfig.organizationName} handles device permissions, local save
              state and your privacy across apps under{" "}
              <code className="code-token text-[var(--ink)]">{siteConfig.packageNamespace}</code>.
              Short version: no ads, no trackers, and your progress stays on your phone.
            </p>
            <dl className="text-[14px] lg:col-span-3 lg:col-start-10">
              <dt className="text-[var(--faint)]">Effective</dt>
              <dd className="mt-1 text-[var(--ink)] tabular-nums">{siteConfig.privacyPolicyEffectiveDate}</dd>
              <dt className="mt-4 text-[var(--faint)]">Publisher</dt>
              <dd className="mt-1 text-[var(--ink)]">
                {siteConfig.organizationName}, Uptodown{" "}
                <code className="code-token">{siteConfig.uptodownHandle}</code>
              </dd>
            </dl>
          </div>
        </IntroReveal>
      </header>

      <div className="page-wrap mt-16 grid grid-cols-1 gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-10">
        <aside className="lg:col-span-3">
          <div className="lg:sticky lg:top-28">
            <PolicyToc sections={POLICY_SECTIONS} />
          </div>
        </aside>

        <article className="flex flex-col gap-16 lg:col-span-8 lg:col-start-5">
          <section id="scope" className="editorial-prose scroll-mt-28">
            <h2 className={sectionHeading}>Publisher and scope</h2>
            <p className={bodyText}>
              This Privacy Policy governs mobile games and software applications
              published by <strong>{siteConfig.organizationName}</strong> (also
              referenced as {siteConfig.organizationAltName}, Uptodown developer profile{" "}
              <code className="code-token">{siteConfig.uptodownHandle}</code>), specifically
              applications distributed under the Android package namespace{" "}
              <code className="code-token">{siteConfig.packageNamespace}</code>, including{" "}
              <strong>Vault Ghost</strong> (
              <code className="code-token">{VAULT_GHOST_DETAILS.packageId}</code>),{" "}
              <strong>Stack or Stop</strong> (
              <code className="code-token">com.zenkaimaster.stackorstop</code>), and{" "}
              <strong>Manga / Zen Manga</strong> (
              <code className="code-token">com.zenkaimaster.manga</code>), and the upcoming{" "}
              <strong>Frostpine Plow</strong> (
              <code className="code-token">com.frostpine.plow</code>).
            </p>
            <p className={bodyText}>
              Vault Ghost and Stack or Stop can also be played in a web browser on this
              site. The browser versions run entirely on your device, save progress only
              in your browser&apos;s local storage, and send nothing back to us.
            </p>
          </section>

          <section id="no-ads" className="editorial-prose scroll-mt-28">
            <h2 className={sectionHeading}>Zero ad SDKs and zero behavioral tracking</h2>
            <p className={bodyText}>
              Zenkaimaster software is built without advertising SDKs, third-party
              attribution trackers, device-fingerprinting libraries, or behavioral
              profiling. We do not sell, rent, broker, or transmit personal user
              information to advertisers or data brokers.
            </p>
            <p className={bodyText}>
              <strong>No account required to play.</strong> Vault Ghost and Stack or Stop
              launch immediately offline without sign-in, email capture, or cloud
              profiles.
            </p>
            <p className={bodyText}>
              <strong>No crash or usage beacons in offline titles.</strong> Vault Ghost
              and Stack or Stop declare zero internet permissions and cannot open
              outbound network connections.
            </p>
          </section>

          <section id="local-storage" className="editorial-prose scroll-mt-28">
            <h2 className={sectionHeading}>Local-only save storage</h2>
            <p className={bodyText}>
              Gameplay progress (including cleared stages, star ratings, Vault Coins,
              Daily Vault Heist completions, Endless Vault high floors, unlocked Nyx
              suits, audio preferences, and haptic settings) is stored strictly inside
              your device&apos;s private application storage.
            </p>
            <p className={bodyText}>
              In <code className="code-token">AndroidManifest.xml</code>, both Vault Ghost
              and Manga explicitly set{" "}
              <code className="code-token">android:allowBackup=&quot;false&quot;</code> so
              local save state is not automatically replicated to external cloud backup
              services. You can reset progress inside Vault Ghost&apos;s Settings &amp;
              About screen or clear app storage via Android system settings.
            </p>
          </section>

          <section id="permissions" className="scroll-mt-28">
            <div className="editorial-prose">
              <h2 className={sectionHeading}>Minimal device permissions</h2>
              <p className="mt-4 text-[16px] leading-[1.75] text-[var(--muted)]">
                Each application declares only the permissions strictly required for its
                visible user features:
              </p>
            </div>

            <div className="mt-8 overflow-x-auto">
              <table className="spec-table w-full min-w-[36rem] border-collapse text-left text-[15px]">
                <caption className="sr-only">
                  Declared permissions and data scope per Zenkaimaster application
                </caption>
                <thead>
                  <tr className="text-[12px] text-[var(--faint)]">
                    <th scope="col" className="py-3 pr-4 font-normal">
                      App
                    </th>
                    <th scope="col" className="py-3 pr-4 font-normal">
                      Declared permission
                    </th>
                    <th scope="col" className="py-3 font-normal">
                      Purpose and storage
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {PERMISSION_ROWS.map((row) => (
                    <tr key={row.packageId}>
                      <th scope="row" className="py-5 pr-4 align-top font-semibold text-[var(--ink)]">
                        {row.name}
                        <div className="mt-1">
                          <code className="code-token text-[12px] font-normal text-[var(--muted)]">
                            {row.packageId}
                          </code>
                        </div>
                      </th>
                      <td className="py-5 pr-4 align-top">
                        <code className="code-token text-[13px] text-[var(--accent-text)]">{row.permission}</code>
                      </td>
                      <td className="py-5 align-top text-[14px] leading-relaxed text-[var(--ink)]/90">
                        {row.purpose}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="age-safety" className="editorial-prose scroll-mt-28">
            <h2 className={sectionHeading}>Age rating and family suitability</h2>
            <p className={bodyText}>
              Vault Ghost is designed for Everyone / All Ages, featuring stylized top-down
              stealth mechanics and cartoon stun gadgets with no blood, gore, chat, or
              in-app purchases. Because Vault Ghost collects zero personal data and
              operates strictly offline, no personal information from children or adults
              is collected or transmitted.
            </p>
            <p className={bodyText}>
              Manga includes a Safe Mode filter enabled by default with an explicit
              age-consent confirmation before changing filtering settings.
            </p>
          </section>

          <section id="contact" className="editorial-prose scroll-mt-28 border-t border-[var(--line)] pt-10">
            <h2 className={sectionHeading}>Contact and privacy inquiries</h2>
            <p className={bodyText}>
              Questions about permissions, APK verification, or deletion of voluntary
              support emails can be sent directly to{" "}
              <a href={`mailto:${siteConfig.supportEmail}`} className="editorial-link font-semibold">
                {siteConfig.supportEmail}
              </a>{" "}
              or submitted through our{" "}
              <Link href="/support" className="editorial-link font-semibold">
                support page
              </Link>
              .
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
