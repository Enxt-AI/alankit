import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  basePath: process.env.NEXT_BASE_PATH || undefined,
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  // BACKEND_ORIGIN is used only server-side (rewrites). Not exposed to the browser
  // so all client fetch calls go through the same-origin Next.js proxy.
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error', 'warn'] } : false,
  },
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store, no-cache',
          },
        ],
      },
    ];
  },
  async rewrites() {
    // Browser code calls same-origin /api/* and nginx routes them.
    // Optional dev convenience: forward /api/* to BACKEND_ORIGIN when set
    // (e.g. local nginx on http://localhost:80). No hardcoded hosts/ports.
    const origin = process.env.BACKEND_ORIGIN?.trim().replace(/\/$/, "");
    if (!origin) return [];
    return [{ source: "/api/:path*", destination: `${origin}/api/:path*` }];
  },
};

export default nextConfig;
