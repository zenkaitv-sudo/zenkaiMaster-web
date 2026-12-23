import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ReleasePage } from "@/components/ReleasePage";
import { getAppByRoute } from "@/components/ui";
import { ZENKAI_CATALOG } from "@/data/catalog";

interface AppPageProps {
  params: Promise<{ slug: string }>;
}

// non-game releases (readers and tools) live under /apps/<slug> and share the release template
export const dynamicParams = false;

export function generateStaticParams() {
  return ZENKAI_CATALOG.filter((app) => app.detailRoute?.startsWith("/apps/")).map((app) => ({
    slug: app.detailRoute!.replace("/apps/", ""),
  }));
}

export async function generateMetadata({ params }: AppPageProps): Promise<Metadata> {
  const { slug } = await params;
  const app = getAppByRoute(`/apps/${slug}`);
  if (!app) {
    return {};
  }
  return {
    title: `${app.name}: ${app.subtitle}`,
    description: `${app.name} (${app.packageId} v${app.version}) for Android. ${app.highlights[0] ?? ""}. Get it on Uptodown.`,
  };
}

export default async function AppPage({ params }: AppPageProps) {
  const { slug } = await params;
  const app = getAppByRoute(`/apps/${slug}`);
  if (!app) {
    notFound();
  }
  return <ReleasePage app={app} />;
}
