import type { NextConfig } from "next";

/**
 * Two ways to build:
 * - Default (Vercel / Node): full app with subdomain routing in src/proxy.ts.
 * - STATIC_EXPORT=true (GitHub Pages): plain HTML in ./out, sites under /labs, /shop, /studio, /books.
 *   NEXT_PUBLIC_BASE_PATH sets the sub-path (e.g. /pinakaplay); leave empty with a custom domain.
 */
const isStatic = process.env.STATIC_EXPORT === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/**
 * Static export can't send headers (GitHub Pages owns those), so these only apply on Vercel.
 * No CSP yet: Next inlines its hydration bootstrap, so a useful CSP needs nonces — tracked separately.
 */
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  ...(isStatic
    ? { output: "export", basePath, trailingSlash: true, images: { unoptimized: true } }
    : {
        async headers() {
          return [{ source: "/(.*)", headers: securityHeaders }];
        },
      }),
};

export default nextConfig;
