import type { Metadata } from "next";
import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { SplitText } from "@/components/Kinetic";
import { IntroReveal } from "@/components/ScrollPrimitives";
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
    answer: `Download ${VAULT_GHOST_DETAILS.apkFileName} (${VAULT_GHOST_DETAILS.apkSize}) or StackOrStop-v1.0.1-release.apk (2.8 MB) directly from the catalog page. On Android 8.0 and newer, tap the APK file and allow "Install unknown apps" for your browser or file manager when prompted. Both games run 100% offline in portrait mode.`,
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

// support: contact routes, faq accordion, and the validated report form
export default function SupportPage() {
  return (
    <div className="pb-[clamp(6rem,12vw,10rem)]">
      <header className="page-wrap pt-[calc(var(--header-h)+3rem)] sm:pt-[calc(var(--header-h)+5rem)]">
        <SplitText
          as="h1"
          trigger="intro"
          text={"Talk to\nthe developer"}
          className="type-poster text-[clamp(4rem,12vw,11rem)] text-[var(--ink)]"
        />
        <IntroReveal delay={0.25}>
          <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[var(--line)] pt-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[13px] text-[var(--faint)]">Email</p>
              <a
                href={`mailto:${siteConfig.supportEmail}`}
                className="link-draw editorial-heading mt-2 inline-block text-[clamp(1.6rem,4vw,3.25rem)] leading-tight font-semibold break-all text-[var(--ink)]"
              >
                {siteConfig.supportEmail}
              </a>
            </div>
            <dl className="grid grid-cols-2 gap-6 text-[15px] lg:col-span-4 lg:col-start-9">
              <div>
                <dt className="text-[13px] text-[var(--faint)]">Uptodown</dt>
                <dd className="mt-2 text-[var(--ink)]">
                  {siteConfig.uptodownProfileUrl ? (
                    <a
                      href={siteConfig.uptodownProfileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link"
                    >
                      <code className="code-token">{siteConfig.uptodownHandle}</code>
                    </a>
                  ) : (
                    <code className="code-token">{siteConfig.uptodownHandle}</code>
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] text-[var(--faint)]">Covers</dt>
                <dd className="mt-2 text-[var(--ink)]">
                  <code className="code-token">{siteConfig.packageNamespace}</code>
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="text-[13px] text-[var(--faint)]">Privacy</dt>
                <dd className="mt-2">
                  <Link href="/privacy" className="link-draw text-[var(--ink)]">
                    Read the privacy policy
                  </Link>
                </dd>
              </div>
            </dl>
          </div>
        </IntroReveal>
      </header>

      <div className="page-wrap mt-24 grid grid-cols-1 gap-20 lg:mt-32 lg:grid-cols-12 lg:gap-10">
        <section aria-labelledby="support-form-heading" className="lg:col-span-6">
          <SupportForm />
        </section>

        <section id="apk-faq" aria-labelledby="faq-title" className="scroll-mt-28 lg:col-span-5 lg:col-start-8">
          <h2 id="faq-title" className="type-h3 text-[var(--ink)]">
            Installing and saves
          </h2>
          <p className="mt-3 text-[15px] text-[var(--muted)]">
            Installing APKs, checking signatures, and where your saves live.
          </p>
          <div className="mt-8">
            <FaqList items={FAQ_ITEMS} />
          </div>
        </section>
      </div>
    </div>
  );
}
