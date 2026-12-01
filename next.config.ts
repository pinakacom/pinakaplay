import type { NextConfig } from "next";

/**
 * Two ways to build:
 * - Default (Vercel / Node): full app with subdomain routing in src/proxy.ts.
 * - STATIC_EXPORT=true (GitHub Pages): plain HTML in ./out, sites under /labs, /shop, /studio, /books.
 *   NEXT_PUBLIC_BASE_PATH sets the sub-path (e.g. /pinakaplay); leave empty with a custom domain.
 */
const isStatic = process.env.STATIC_EXPORT === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  ...(isStatic
    ? { output: "export", basePath, trailingSlash: true, images: { unoptimized: true } }
    : {}),
};

export default nextConfig;
