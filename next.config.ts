import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Disabled while debugging client hydration hang (pages stuck on «جاري التحميل»).
  // Re-enable once offline/PPR behavior is verified in this Next version.
  // cacheComponents: true,
  // partialPrefetching: true,
  // experimental: { useOffline: true },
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
