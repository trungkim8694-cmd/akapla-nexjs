import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date().toISOString();

  const routes: Array<{
    path: string;
    changeFrequency: "weekly" | "monthly";
    priority: number;
  }> = [
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "/services", changeFrequency: "weekly", priority: 0.9 },
    { path: "/reverse-engineering", changeFrequency: "weekly", priority: 0.9 },
    { path: "/equipment", changeFrequency: "monthly", priority: 0.85 },
    { path: "/flow", changeFrequency: "monthly", priority: 0.85 },
    { path: "/company", changeFrequency: "monthly", priority: 0.8 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
    { path: "/privacy", changeFrequency: "monthly", priority: 0.4 },
  ];

  return routes.map((route) => ({
    url: route.path === "" ? `${SITE_URL}/` : `${SITE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
