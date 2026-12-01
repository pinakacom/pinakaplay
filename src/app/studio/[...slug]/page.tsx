import { siteSlugPages } from "@/lib/routes";

const r = siteSlugPages("studio");
export const dynamicParams = false;
export const generateStaticParams = r.generateStaticParams;
export const generateMetadata = r.generateMetadata;
export default r.Page;
