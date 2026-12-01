import { siteSlugPages } from "@/lib/routes";

const r = siteSlugPages("group");
type Params = { params: Promise<{ page: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => r.generateStaticParams().map((p) => ({ page: p.slug[0] }));
export const generateMetadata = async ({ params }: Params) => r.generateMetadata({ params: params.then((p) => ({ slug: [p.page] })) });
export default async function GroupPage({ params }: Params) {
  return r.Page({ params: params.then((p) => ({ slug: [p.page] })) });
}
