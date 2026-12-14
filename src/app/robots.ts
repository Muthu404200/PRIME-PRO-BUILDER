import type { MetadataRoute } from "next";
import { SITE_IDENTITY } from "@/data/site-config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_IDENTITY.url}/sitemap.xml`,
  };
}
