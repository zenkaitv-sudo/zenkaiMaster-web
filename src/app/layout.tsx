import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono, Noto_Sans_JP } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { siteConfig } from "@/data/site";
import "./globals.css";

// opsz tightens large headings, wdth unlocks the condensed poster cut
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  variable: "--font-bricolage",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const notoSansJp = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-noto-jp",
  display: "swap",
});

// monospace reserved strictly for package ids, versions, and sha fingerprints
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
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

export const viewport: Viewport = {
  themeColor: "#0A0B0E",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${geist.variable} ${notoSansJp.variable} ${geistMono.variable}`}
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
