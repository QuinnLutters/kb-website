import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The first hi-fi prototype stays available here.
  async redirects() {
    return [{ source: "/prototype", destination: "/prototype/index.html", permanent: false }];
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
