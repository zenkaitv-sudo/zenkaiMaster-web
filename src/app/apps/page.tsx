import { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogDirectory } from "@/components/CatalogDirectory";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Catalog: Games & Reading",
  description:
    "Browse Zenkaimaster Android releases and active projects including Vault Ghost, Stack or Stop, and Manga (Zen Manga).",
};

// catalog index page wrapping client search-param filtering in suspense for static export
export default function AppsPage() {
  return (
    <section className="bg-[var(--bg)] pt-12 pb-20 sm:pt-16 sm:pb-28">
      <div className="page-wrap">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h1 className="type-display font-bold text-[var(--ink)]">
              Software catalog
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="editorial-prose text-[17px] leading-relaxed text-[var(--muted)]">
              Every project published or actively engineered by{" "}
              {siteConfig.organizationName}, listing exact package IDs, Android SDK
              targets, and honest release status. Screenshots open only inside each
              app dossier.
            </p>
          </div>
        </div>

        <div className="mt-12">
          <Suspense
            fallback={
              <div className="bg-[var(--surface)] p-8 text-[15px] text-[var(--muted)]">
                Loading software directory...
              </div>
            }
          >
            <CatalogDirectory />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
