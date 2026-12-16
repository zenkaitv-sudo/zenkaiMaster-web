import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

// expose standard crawler directives and sitemap location for publisher domain verification
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${siteConfig.domainUrl}/sitemap.xml`,
  };
}
