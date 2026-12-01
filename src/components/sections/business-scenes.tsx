import type { ImgKey } from "@/content/images";
import type { BusinessSite } from "@/lib/sites";
import { Photo } from "./visuals";

/** Two non-human, locally hosted Pexels photos per business page; cities are editorial, not office claims. */
const SCENES: Record<BusinessSite, [{ image: ImgKey; caption: string }, { image: ImgKey; caption: string }]> = {
  labs: [
    { image: "bengaluruSkyline", caption: "Bengaluru architecture" },
    { image: "serverAisle", caption: "Infrastructure and systems" },
  ],
  shop: [
    { image: "dubaiSkyline", caption: "Dubai skyline" },
    { image: "warehouseBoxes", caption: "Inventory and fulfilment" },
  ],
  studio: [
    { image: "singaporeSkyline", caption: "Singapore skyline" },
    { image: "cameraShoot", caption: "Content production" },
  ],
  books: [
    { image: "newYorkSkyline", caption: "New York skyline" },
    { image: "financeDesk", caption: "Financial planning" },
  ],
};

export function BusinessScenes({ site }: { site: BusinessSite }) {
  return (
    <section aria-label="City and work photography" className="border-y border-line bg-paper py-10 md:py-14">
      <div className="container-x grid gap-4 sm:grid-cols-2">
        {SCENES[site].map((scene) => (
          <figure key={scene.image} className="overflow-hidden rounded-2xl border border-line bg-white">
            <div className="h-[180px] overflow-hidden md:h-[220px]">
              <Photo k={scene.image} sizes="(min-width: 640px) 50vw, 100vw" />
            </div>
            <figcaption className="px-4 py-2.5 text-xs font-semibold text-slate">{scene.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
