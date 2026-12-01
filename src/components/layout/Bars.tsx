import { ArrowRight } from "lucide-react";
import { href, SITES, PARENT, type SiteKey } from "@/lib/sites";
import { SiteLink } from "../SiteLink";

const SWITCH: { key: SiteKey; label: string }[] = [
  { key: "group", label: "Pinaka Play" },
  { key: "labs", label: "Labs" },
  { key: "shop", label: "Shop" },
  { key: "studio", label: "Studio" },
  { key: "books", label: "Books" },
];

export function GroupSwitcher({ site }: { site: SiteKey }) {
  return (
    <div className="bg-night text-white">
      <div className="container-x flex h-9 items-center justify-between gap-4 text-[12px]">
        <nav aria-label="Pinaka businesses" className="flex items-center gap-4 overflow-x-auto whitespace-nowrap">
          {SWITCH.map((s) => {
            const active = s.key === site;
            return (
              <SiteLink
                key={s.key}
                href={href(s.key, "/")}
                aria-current={active ? "page" : undefined}
                className={`border-b-2 py-1 font-sans font-medium ${active ? "text-white" : "border-transparent text-haze hover:text-white"}`}
                style={active ? { borderColor: s.key === "group" ? "var(--color-ice)" : SITES[s.key].accent } : undefined}
              >
                {s.label}
              </SiteLink>
            );
          })}
        </nav>
        <a href={PARENT.whatsapp} className="hidden text-haze hover:text-white md:inline">WhatsApp {PARENT.phone}</a>
      </div>
    </div>
  );
}

export function AnnouncementBar({ site }: { site: SiteKey }) {
  const a = SITES[site].announcement;
  return (
    <div className="bg-ice text-night">
      <div className="container-x flex min-h-9 flex-wrap items-center justify-center gap-x-3 gap-y-1 py-1.5 text-center text-[13px]">
        <span>{a.text}</span>
        <SiteLink href={href(a.site, a.path)} className="link-arrow text-[13px] underline-offset-2 hover:underline">
          {a.label} <ArrowRight className="size-3.5" aria-hidden="true" />
        </SiteLink>
      </div>
    </div>
  );
}
