import Image from "next/image";
import { href, SITES, PARENT, type SiteKey } from "@/lib/sites";
import { asset } from "@/lib/sites";
import { SiteLink } from "../SiteLink";

export function Logo({ site, invert = false }: { site: SiteKey; invert?: boolean }) {
  const meta = SITES[site];
  const isGroup = site === "group";
  return (
    <SiteLink href={href(site, "/")} className="flex items-center gap-2.5" aria-label={`${meta.name} home`}>
      {isGroup ? (
        <Image
          src={asset(invert ? "/brand/pinaka-play-lockup-dark.png" : "/brand/pinaka-play-lockup.png")}
          alt="" width={160} height={32} priority className="h-auto w-40"
        />
      ) : (
        <>
          <Image
            src={asset(invert ? "/brand/pinaka-mark-official-dark.png" : "/brand/pinaka-mark-official.png")}
            alt="" width={30} height={30} priority className="size-[30px]"
          />
          <span className="flex flex-col leading-none">
            <span className={`font-sans text-[17px] font-semibold tracking-[-0.02em] ${invert ? "text-white" : "text-night"}`}>
              Pinaka <span style={{ color: invert ? "#fff" : meta.accent }}>{meta.short}</span>
            </span>
            <span className={`mt-1 text-[10px] font-medium tracking-wide ${invert ? "text-haze" : "text-mute"}`}>by {PARENT.legalName}</span>
          </span>
        </>
      )}
    </SiteLink>
  );
}
