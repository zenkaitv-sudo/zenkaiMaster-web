import type { Metadata } from "next";
import Link from "next/link";
import { EditorialRevealRow } from "@/components/ScrollPrimitives";
import { SupportForm } from "@/components/SupportForm";
import { siteConfig } from "@/data/site";
import { VAULT_GHOST_DETAILS } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Support & Android APK FAQ",
  description:
    "Contact Zenkaimaster developer support, report bugs, verify APK signatures, and read Android installation and save progress guidance.",
};

const FAQ_ITEMS = [
  {
    question: "How do I install Vault Ghost or Stack or Stop APK on Android?",
    answer: `Download ${VAULT_GHOST_DETAILS.apkFileName} (${VAULT_GHOST_DETAILS.apkSize}) or StackOrStop-v1.0.1-release.apk (2.8 MB) directly from the Get apps catalog page. On Android 8.0 and newer, tap the APK file and allow "Install unknown apps" for your browser or file manager when prompted. Both games run 100% offline in portrait mode.`,
  },
  {
    question: "How can I verify that an APK build is genuinely signed by Zenkaimaster?",
    answer: `Check the package ID (${VAULT_GHOST_DETAILS.packageId}) and compare the release certificate SHA-256 fingerprint (${VAULT_GHOST_DETAILS.sha256}) against the signature details printed on our Vault Ghost release page.`,
  },
  {
    question: "Where is my Vault Ghost save progress stored, and how do I reset it?",
    answer:
      "All stars, cleared stages, Daily Vault completions, Endless best floors, and Shadow Armory unlocks live locally inside private device storage with allowBackup disabled. To start fresh, open Settings & About inside Vault Ghost and choose progress reset.",
  },
  {
    question: "Why does Vault Ghost only request the VIBRATE permission?",
    answer:
      "Vault Ghost is engineered to run 100% offline with zero ads and zero analytics. android.permission.VIBRATE powers optional haptic feedback when using gadgets or clearing stages and can be toggled off anytime in Settings.",
  },
] as const;

// support form and android apk troubleshooting documentation
export default function SupportPage() {
  return (
    <section className="bg-[var(--bg)] pt-12 pb-20 sm:pt-16 sm:pb-28">
      <div className="page-wrap">
        <div className="grid grid-cols-1 gap-6 pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h1 className="type-display font-bold text-[var(--ink)]">
              Support &amp; contact
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="editorial-prose text-[17px] leading-relaxed text-[var(--muted)]">
              Direct developer assistance for{" "}
              <code className="code-token text-[15px] text-[var(--ink)]">
                {siteConfig.packageNamespace}
              </code>{" "}
              releases, bug reports, APK signature questions, and Uptodown store
              verification.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <EditorialRevealRow className="lg:col-span-7">
            <SupportForm />
          </EditorialRevealRow>

          <div id="apk-faq" className="flex flex-col gap-6 lg:col-span-5">
            <EditorialRevealRow delay={0.05}>
              <div className="bg-[var(--surface)] p-6">
                <h2 className="editorial-heading text-xl font-semibold text-[var(--ink)]">
                  Direct publisher channels
                </h2>
                <dl className="mt-4 flex flex-col gap-3.5 text-[15px]">
                  <div>
                    <dt className="text-[13px] text-[var(--muted)]">Support email</dt>
                    <dd className="mt-0.5">
                      <a
                        href={`mailto:${siteConfig.supportEmail}`}
                        className="editorial-link font-semibold text-[var(--ink)]"
                      >
                        {siteConfig.supportEmail}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[13px] text-[var(--muted)]">Uptodown developer handle</dt>
                    <dd className="mt-0.5">
                      {siteConfig.uptodownProfileUrl ? (
                        <a
                          href={siteConfig.uptodownProfileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link font-semibold text-[var(--ink)]"
                        >
                          {siteConfig.uptodownHandle}
                        </a>
                      ) : (
                        <code className="code-token font-semibold text-[var(--ink)]">
                          {siteConfig.uptodownHandle}
                        </code>
                      )}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[13px] text-[var(--muted)]">Privacy policy</dt>
                    <dd className="mt-0.5">
                      <Link href="/privacy" className="editorial-link font-semibold text-[var(--ink)]">
                        Read Zenkaimaster Privacy Policy
                      </Link>
                    </dd>
                  </div>
                </dl>
              </div>
            </EditorialRevealRow>

            <EditorialRevealRow delay={0.1}>
              <div className="bg-[var(--surface)] p-6">
                <h2 className="editorial-heading text-2xl font-semibold tracking-[-0.02em] text-[var(--ink)]">
                  Android APK &amp; Save FAQ
                </h2>
                <div className="mt-6 flex flex-col gap-7">
                  {FAQ_ITEMS.map((item, idx) => (
                    <EditorialRevealRow key={item.question} delay={idx * 0.04}>
                      <div>
                        <h3 className="editorial-heading text-[17px] font-semibold leading-snug text-[var(--ink)]">
                          {item.question}
                        </h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-[var(--muted)]">
                          {item.answer}
                        </p>
                      </div>
                    </EditorialRevealRow>
                  ))}
                </div>
              </div>
            </EditorialRevealRow>
          </div>
        </div>
      </div>
    </section>
  );
}
