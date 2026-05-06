import type { NextConfig } from "next";
import { securityHeaders } from "@/assets/headers";
import path from "path";

const pageCacheHeader = {
  key: "Cache-Control",
  value: "public, max-age=3600",
};

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  compress: true,
  output: "standalone",
  outputFileTracingRoot: path.join(__dirname),
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders.map(([key, value]) => ({ key, value })),
      },
            {
        source: "/",
        headers: [
          pageCacheHeader
        ],
      },
      {
        source: "/static-1",
        headers: [
          pageCacheHeader
        ],
      },
      {
        source: "/static-2",
        headers: [
          pageCacheHeader
        ],
      },
      {
        source: "/live",
        headers: [
          pageCacheHeader
        ],
      },
            {
        source: "/list",
        headers: [
          pageCacheHeader
        ],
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
    ];
  },
};

export default nextConfig;
