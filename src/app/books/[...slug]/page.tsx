import { siteSlugPages } from "@/lib/routes";

const r = siteSlugPages("books");
export const dynamicParams = false;
export const generateStaticParams = r.generateStaticParams;
export const generateMetadata = r.generateMetadata;
export default r.Page;
