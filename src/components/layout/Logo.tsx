import Image from "next/image";
import { href, SITES, PARENT, type SiteKey } from "@/lib/sites";
import { asset } from "@/lib/sites";
import { SiteLink } from "../SiteLink";

export function Logo({ site, invert = false }: { site: SiteKey; invert?: boolean }) {
  const meta = SITES[site];
  const isGroup = site === "group";
  return (
    <SiteLink href={href(site, "/")} className="flex items-center gap-2.5" aria-label={`${meta.name} home`}>
      <Image
        src={asset(invert ? "/brand/pinaka-logo-ice.webp" : "/brand/pinaka-logo-ocean.webp")}
        alt="" width={36} height={36} priority className="size-9 shrink-0"
      />
      <span className="flex flex-col leading-none">
        <span className={`font-sans text-[17px] font-semibold tracking-[-0.02em] ${invert ? "text-white" : "text-night"}`}>
          Pinaka <span style={{ color: invert ? "#fff" : meta.accent }}>{isGroup ? "Play" : meta.short}</span>
        </span>
        <span className={`mt-1 text-[10px] font-medium tracking-wide ${invert ? "text-haze" : "text-mute"}`}>by {PARENT.legalName}</span>
      </span>
    </SiteLink>
  );
}
