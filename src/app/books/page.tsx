import { siteHome } from "@/lib/routes";

const r = siteHome("books");
export const metadata = r.metadata;
export default r.Page;
