import { siteSlugPages } from "@/lib/routes";

const r = siteSlugPages("shop");
export const dynamicParams = false;
export const generateStaticParams = r.generateStaticParams;
export const generateMetadata = r.generateMetadata;
export default r.Page;
