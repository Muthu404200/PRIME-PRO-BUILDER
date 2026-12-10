import type { MetadataRoute } from "next";
import { SITE_IDENTITY } from "@/data/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/properties", "/architecture", "/contact"];

  return routes.map((route) => ({
    url: `${SITE_IDENTITY.url}${route}`,
    lastModified: "2026-12-08",
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
