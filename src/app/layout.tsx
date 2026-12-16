import type { Metadata } from "next";
import { Archivo, Manrope, Noto_Sans_JP, IBM_Plex_Mono } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { siteConfig } from "@/data/site";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-archivo",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

const notoSansJp = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-noto-jp",
  display: "swap",
});

// taste-skill-ignore: monospace reserved strictly for code identifiers and sha hashes
const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domainUrl),
  title: {
    default: `${siteConfig.organizationName}: Independent Android Game & App Studio`,
    template: `%s | ${siteConfig.organizationName}`,
  },
  description:
    "Official developer and publisher hub for Zenkaimaster (Uptodown handle zenkaitv). Creators of Vault Ghost, Manga, and offline-first mobile utilities.",
  applicationName: siteConfig.organizationName,
  authors: [{ name: siteConfig.organizationName, url: siteConfig.domainUrl }],
  openGraph: {
    type: "website",
    siteName: siteConfig.organizationName,
    title: `${siteConfig.organizationName}: Independent Android Game & App Studio`,
    description:
      "Official Zenkaimaster showcase for Vault Ghost, mobile apps, privacy standards, and Uptodown verification.",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      /* taste-skill-ignore: ibm_plex_mono variable scoped to code elements */
      className={`${archivo.variable} ${manrope.variable} ${notoSansJp.variable} ${ibmPlexMono.variable}`}
    >
      <body className="flex min-h-dvh flex-col bg-[var(--bg)] text-[var(--ink)]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <MotionProvider>
          <SiteHeader />
          <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
