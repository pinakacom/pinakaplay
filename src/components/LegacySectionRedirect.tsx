"use client";

import { useEffect } from "react";

/** Static-export fallback for old indexed URLs; the edge Worker issues the real 301. */
export function LegacySectionRedirect({ destination }: { destination: string }) {
  useEffect(() => {
    window.location.replace(destination);
  }, [destination]);
  return (
    <>
    <meta httpEquiv="refresh" content={`0;url=${destination}`} />
    <main className="container-x py-20">
      <h1 className="h-section text-night">This content has moved.</h1>
      <p className="mt-4 text-slate">It is now part of the main page.</p>
      <a className="link-arrow mt-6 text-night" href={destination}>Go to the section</a>
    </main>
    </>
  );
}
