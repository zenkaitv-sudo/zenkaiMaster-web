import type { MetadataRoute } from "next";
import { ZENKAI_CATALOG } from "@/data/catalog";
import { siteConfig } from "@/data/site";

// every public route, including one page per release, for search engines and store reviewers
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.domainUrl;
  const releaseRoutes = ZENKAI_CATALOG.flatMap((app) => (app.detailRoute ? [app.detailRoute] : []));
  const routes = ["/", "/apps", ...releaseRoutes, "/privacy", "/support"];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "/" || route === "/apps" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : releaseRoutes.includes(route) || route === "/apps" ? 0.9 : 0.6,
  }));
}
