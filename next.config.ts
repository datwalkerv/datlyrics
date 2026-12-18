import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The player frame is static HTML: no function runs per hit (see public/embed.html).
  async rewrites() {
    return [{ source: "/embed", destination: "/embed.html" }];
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
