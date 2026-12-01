import type { ImgKey } from "@/content/images";
import type { BusinessSite } from "@/lib/sites";
import { Photo } from "./visuals";

/**
 * One non-human photo per business page, used as quiet background texture
 * between the hero and the main content. Deliberately uncaptioned: the image
 * sets a mood, it is not a claim about offices or cities.
 */
const SCENES: Record<BusinessSite, ImgKey> = {
  labs: "serverAisle",
  shop: "warehouseBoxes",
  studio: "cameraShoot",
  books: "financeDesk",
};

export function BusinessScenes({ site }: { site: BusinessSite }) {
  return (
    <div aria-hidden="true" data-scene-band="" className="relative h-[140px] overflow-hidden bg-paper md:h-[180px]">
      <Photo k={SCENES[site]} sizes="100vw" className="opacity-40 saturate-[0.65] [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" />
      <div className="absolute inset-0 bg-gradient-to-r from-paper/50 via-transparent to-paper/50" />
    </div>
  );
}
