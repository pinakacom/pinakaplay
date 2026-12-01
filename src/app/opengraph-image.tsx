import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";

export const alt = "Pinaka Play — Build. Sell. Grow. Run.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
// Required for `output: "export"`: prerender this image at build time instead of on demand.
export const dynamic = "force-static";

export default function Image() {
  return ogImage("group");
}
