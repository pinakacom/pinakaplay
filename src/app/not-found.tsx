import { SiteShell } from "@/components/layout/SiteShell";
import { SiteLink } from "@/components/SiteLink";
import { href } from "@/lib/sites";

export const metadata = { title: "Page not found — Pinaka Play", robots: { index: false } };

export default function NotFound() {
  return (
    <SiteShell site="group">
      <section className="bg-sand">
        <div className="container-x py-32">
          <p className="eyebrow text-ocean">404</p>
          <h1 className="h-display mt-3 text-night">This page isn&apos;t here. <span className="text-mute">Let&apos;s get you back on track.</span></h1>
          <SiteLink href={href("group", "/")} className="btn-dark mt-8">Go to the homepage</SiteLink>
        </div>
      </section>
    </SiteShell>
  );
}
