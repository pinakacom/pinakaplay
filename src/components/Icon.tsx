import { ICONS } from "@/lib/icon-map";
import { ICON_SPRITE_VERSION } from "@/lib/icon-sprite-version";

/**
 * Icons come from one external sprite (`/brand/icons.svg`, generated from `icon-map.ts`).
 * The sprite is referenced by `<use>` so the same 24×24 path data is not repeated in every page.
 */
export function Icon({ name, className = "size-[18px]", strokeWidth = 1.75 }: { name: string; className?: string; strokeWidth?: number }) {
  const key = name in ICONS ? name : "sparkles";
  return (
    <svg
      className={`ps-icon ${className}`}
      viewBox="0 0 24 24"
      strokeWidth={strokeWidth}
      aria-hidden="true"
      focusable="false"
    >
      <use href={`/brand/icons.svg?v=${ICON_SPRITE_VERSION}#i-${key}`} />
    </svg>
  );
}

export function IconTile({ name, bg = "var(--color-ice)", color = "var(--color-night)" }: { name: string; bg?: string; color?: string }) {
  return (
    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg" style={{ background: bg, color }}>
      <Icon name={name} className="size-[22px]" />
    </span>
  );
}
