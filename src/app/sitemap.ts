import type { MetadataRoute } from "next";
import { SITE_IDENTITY } from "@/data/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/properties",
    "/architecture",
    "/3d-view",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${SITE_IDENTITY.url}${route}`,
    lastModified: "2026-12-12",
    changeFrequency: "monthly",
    priority: route === "" ? 1 : route === "/3d-view" ? 0.7 : 0.8,
  }));
}
