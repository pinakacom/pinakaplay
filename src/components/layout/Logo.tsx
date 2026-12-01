import Image from "next/image";
import { href, SITES, PARENT, type SiteKey } from "@/lib/sites";
import { asset } from "@/lib/sites";
import { SiteLink } from "../SiteLink";

export function Logo({ site, invert = false }: { site: SiteKey; invert?: boolean }) {
  const meta = SITES[site];
  const isGroup = site === "group";
  return (
    <SiteLink href={href(site, "/")} className="flex items-center gap-2.5" aria-label={`${meta.name} home`}>
      <Image src={asset("/brand/pinaka-mark.png")} alt="" width={30} height={29} priority className={invert ? "brightness-0 invert" : ""} />
      <span className="flex flex-col leading-none">
        <span className={`font-sans text-[17px] font-semibold tracking-[-0.02em] ${invert ? "text-white" : "text-night"}`}>
          {isGroup ? (
            <>Pinaka <span style={{ color: invert ? "var(--color-ice)" : "var(--color-blue)" }}>Play</span></>
          ) : (
            <>Pinaka <span style={{ color: invert ? "#fff" : meta.accent }}>{meta.short}</span></>
          )}
        </span>
        {!isGroup && (
          <span className={`mt-1 text-[10px] font-medium tracking-wide ${invert ? "text-haze" : "text-mute"}`}>by {PARENT.legalName}</span>
        )}
      </span>
    </SiteLink>
  );
}
