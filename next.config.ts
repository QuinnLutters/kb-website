import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Until the real site is built, the home page opens the hi-fi prototype.
  async redirects() {
    return [
      { source: "/", destination: "/prototype/index.html", permanent: false },
      { source: "/prototype", destination: "/prototype/index.html", permanent: false },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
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
