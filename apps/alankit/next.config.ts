import type { NextConfig } from "next";

const backendOrigin = process.env.BACKEND_ORIGIN?.trim().replace(/\/$/, "");

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
    agentUpgrade: "security",
  },
  images: {
    localPatterns: [
      {
        pathname: "/logo2.png",
        search: "?v=2",
      },
    ],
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
  async rewrites() {
    // Browser code calls same-origin /api/* and nginx routes them.
    // Optional dev convenience: forward /api/* to BACKEND_ORIGIN when set
    // (e.g. local nginx on http://localhost:80). No hardcoded hosts/ports.
    if (!backendOrigin) return [];
    return [{ source: "/api/:path*", destination: `${backendOrigin}/api/:path*` }];
  },
};

export default nextConfig;
