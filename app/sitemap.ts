import type { MetadataRoute } from "next";
import { env } from "@/config/env";
import { footerNav, mainNav } from "@/config/site";
import { diplomates } from "@/content/people";
import { projects } from "@/content/projects";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!env.siteLive) return [];
  return [
    ...[...mainNav, ...footerNav].map((n) => n.href),
    ...diplomates.map((p) => `/diplomates/${p.slug}`),
    ...projects.map((p) => `/projects/${p.slug}`),
  ].map((path) => ({ url: new URL(path, env.siteUrl).href }));
}
