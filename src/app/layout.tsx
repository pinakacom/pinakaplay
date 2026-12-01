import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "@fontsource-variable/inter";
import "./globals.css";
import { BASE_DOMAIN } from "@/lib/sites";

export const metadata: Metadata = {
  metadataBase: new URL(`https://${BASE_DOMAIN}`),
  title: { default: "Pinaka Play — Build. Sell. Grow. Run.", template: "%s" },
  description: "Pinaka Play: one partner for your tech, commerce, marketing and finance: Pinaka Labs, Shop, Studio and Books.",
  openGraph: { siteName: "Pinaka Play", type: "website", locale: "en_IN" },
};

export const viewport: Viewport = { themeColor: "#033855" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        {/* Photos are served from the Pexels CDN; warm the connection before the hero image is discovered. */}
        <link rel="preconnect" href="https://images.pexels.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://images.pexels.com" />
        {children}
      </body>
    </html>
  );
}
