import type { ReactNode } from "react";
import type { SiteKey } from "@/lib/sites";
import { AnnouncementBar, GroupSwitcher } from "./Bars";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { RevealObserver } from "../motion/RevealObserver";

export function SiteShell({ site, children, hideAnnouncement = false }: { site: SiteKey; children: ReactNode; hideAnnouncement?: boolean }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2">
        Skip to content
      </a>
      <GroupSwitcher site={site} />
      {!hideAnnouncement && <AnnouncementBar site={site} />}
      <Nav site={site} />
      <main id="main">{children}</main>
      <Footer site={site} />
      <RevealObserver />
    </>
  );
}
