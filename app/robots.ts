import type { MetadataRoute } from "next";
import { env } from "@/config/env";

export const dynamic = "force-dynamic";

// Before launch, crawling stays open so search engines can read the noindex tag set in app/layout.tsx
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: env.siteLive ? `${env.siteUrl}/sitemap.xml` : undefined,
  };
}
