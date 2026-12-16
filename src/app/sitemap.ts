import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

// enumerate all static publisher routes for search engines and store verifiers
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.domainUrl;
  const routes = ["/", "/apps", "/games/vault-ghost", "/privacy", "/support"] as const;

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "/" || route === "/apps" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route === "/games/vault-ghost" || route === "/apps" ? 0.9 : 0.7,
  }));
}
