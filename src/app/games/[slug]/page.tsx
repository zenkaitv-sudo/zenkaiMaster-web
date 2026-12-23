import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ReleasePage } from "@/components/ReleasePage";
import { getAppByRoute } from "@/components/ui";
import { ZENKAI_CATALOG } from "@/data/catalog";

interface GamePageProps {
  params: Promise<{ slug: string }>;
}

// vault ghost has its own hand-built page at /games/vault-ghost; every other game uses the shared template
export const dynamicParams = false;

export function generateStaticParams() {
  return ZENKAI_CATALOG.filter(
    (app) => app.detailRoute?.startsWith("/games/") && app.detailRoute !== "/games/vault-ghost"
  ).map((app) => ({ slug: app.detailRoute!.replace("/games/", "") }));
}

export async function generateMetadata({ params }: GamePageProps): Promise<Metadata> {
  const { slug } = await params;
  const app = getAppByRoute(`/games/${slug}`);
  if (!app) {
    return {};
  }
  return {
    title: `${app.name}: ${app.subtitle}`,
    description: `${app.name} (${app.packageId} v${app.version}) for Android. ${app.highlights[0] ?? ""}. Download the APK or get it on Uptodown.`,
  };
}

export default async function GamePage({ params }: GamePageProps) {
  const { slug } = await params;
  const app = getAppByRoute(`/games/${slug}`);
  if (!app) {
    notFound();
  }
  return <ReleasePage app={app} />;
}
