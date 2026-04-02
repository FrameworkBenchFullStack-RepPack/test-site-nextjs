import type { NextConfig } from "next";
import { securityHeaders } from "@/assets/headers";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  cacheComponents: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders.map(([key, value]) => ({ key, value })),
      },
      {
        source: "/icon.svg",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400",
          },
        ],
      },
      // {
      //   source: "/static-1",
      //   headers: [
      //     {
      //       key: "Cache-Control",
      //       value: "public, max-age=3600",
      //     },
      //   ],
      // },
      // {
      //   source: "/static-2",
      //   headers: [
      //     {
      //       key: "Cache-Control",
      //       value: "public, max-age=3600",
      //     },
      //   ],
      // },
      // {
      //   source: "/list",
      //   headers: [
      //     {
      //       key: "Cache-Control",
      //       value: "public, max-age=3600",
      //     },
      //   ],
      // },
      // {
      //   source: "/live",
      //   headers: [
      //     {
      //       key: "Cache-Control",
      //       value: "public, max-age=3600",
      //     },
      //   ],
      // },
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

// Static HTML pages need normal HTTP cache headers for browser caching.
// `use cache`/`cacheLife` only control Next.js server and client-router caches.

export default nextConfig;
