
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
