import type { Metadata } from "next";
import { LegacySectionRedirect } from "@/components/LegacySectionRedirect";
import { href } from "@/lib/sites";
import { productionUrl } from "@/lib/urls";

export const metadata: Metadata = {
  title: "Studio — Services",
  robots: { index: false, follow: true },
  alternates: { canonical: productionUrl("studio", "/") },
};

/** The old Work showcase is retired; send it to the services section. */
export default function StudioWorkRedirect() {
  return <LegacySectionRedirect destination={href("studio", "/services")} />;
}
