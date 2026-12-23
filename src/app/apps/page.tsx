import type { Metadata } from "next";
import { CatalogDirectory } from "@/components/CatalogDirectory";
import { SplitText } from "@/components/Kinetic";
import { IntroReveal } from "@/components/ScrollPrimitives";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Catalog: Games & Reading",
  description:
    "Browse Zenkaimaster Android releases: Vault Ghost, Stack or Stop, Frostpine Plow and Zen Manga. Download the APKs here or get them on Uptodown.",
};

// catalog index: poster title, release list linking to each release page, and downloads
export default function AppsPage() {
  return (
    <section className="pb-[clamp(6rem,12vw,10rem)]">
      <div className="page-wrap pt-[calc(var(--header-h)+3rem)] sm:pt-[calc(var(--header-h)+5rem)]">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <SplitText
            as="h1"
            trigger="intro"
            text="Catalog"
            className="type-poster text-[clamp(5rem,17vw,16rem)] text-[var(--ink)] lg:col-span-8"
          />
          <IntroReveal delay={0.25} className="lg:col-span-4 lg:pb-4">
            <p className="text-[16px] leading-relaxed text-[var(--muted)]">
              Everything {siteConfig.organizationName} has shipped, with package names,
              versions and download links for this site and Uptodown.
            </p>
          </IntroReveal>
        </div>

        <div className="mt-14 lg:mt-20">
          <CatalogDirectory />
        </div>
      </div>
    </section>
  );
}
