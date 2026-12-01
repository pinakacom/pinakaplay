import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { BASE_PATH } from "@/lib/sites";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  children: ReactNode;
};

/** Absolute URLs, protocol links (mailto:, tel:), in-page anchors and protocol-relative URLs. */
const NOT_ROUTABLE = /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i;

/**
 * Internal links go through `next/link` so navigation is client-side and prefetched.
 * Everything else stays a plain anchor — cross-site links in subdomain mode, mailto:, tel:, #anchors.
 *
 * Skipped on static export (GitHub Pages): `href()` has already applied NEXT_PUBLIC_BASE_PATH and
 * next/link would prepend basePath a second time.
 */
export function SiteLink({ href, children, ...rest }: Props) {
  if (BASE_PATH || NOT_ROUTABLE.test(href)) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}
