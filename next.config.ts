import type { NextConfig } from "next";

// The Express API. Requests from the browser never go here directly: they hit
// this app's own origin and are proxied by the rewrite below. That keeps the
// httpOnly auth cookies first-party, which is required by mobile browsers
// (Safari/iOS blocks third-party cookies completely).
const API_PROXY_TARGET = (
  process.env.API_PROXY_TARGET || process.env.NEXT_PUBLIC_API_BASE_URL!
).replace(/\/+$/, "");

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  async rewrites() {
    return [
      {
        source: "/api/v1/:path*",
        destination: `${API_PROXY_TARGET}/:path*`,
      },
    ];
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
