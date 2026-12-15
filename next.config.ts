
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,

  async redirects() {
    return [
       {
      source: "/index1.html",
      destination: "/",
      permanent: true,
    },
    {
      source: "/contact.html",
      destination: "/contact",
      permanent: true,
    },
    {
      source: "/ourprojects.html",
      destination: "/architecture",
      permanent: true,
    },
    {
      source: "/about.html",
      destination: "/about",
      permanent: true,
    },
    {
      source: "/properties.html",
      destination: "/properties",
      permanent: true,
    },
    {
      source: "/architecture.html",
      destination: "/architecture",
      permanent: true,
    },
    ];
  },

  experimental: {
    turbopackPluginRuntimeStrategy: "workerThreads",
  },

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
