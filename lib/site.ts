// Two regional sites from one codebase:
//   https://erptitans.ca  -> Canadian site (en-CA)
//   https://erptitans.com -> US / international site (en-US, x-default)
// Shared pages are canonical to their own domain and list the other as an hreflang alternate,
// so Google treats them as regional versions rather than duplicates. Location pages belong to
// one domain only (see homeDomainFor).

import { headers } from "next/headers";
import { locations } from "@/lib/locations";

export const CA_URL = "https://erptitans.ca";
export const COM_URL = "https://erptitans.com";

export type Site = { base: string; isCA: boolean; lang: "en-CA" | "en-US"; ogLocale: "en_CA" | "en_US" };

export async function getSite(): Promise<Site> {
  const h = await headers();
  const host = (h.get("x-forwarded-host") || h.get("host") || "").toLowerCase();
  const isCA = host.endsWith("erptitans.ca");
  return isCA
    ? { base: CA_URL, isCA: true, lang: "en-CA", ogLocale: "en_CA" }
    : { base: COM_URL, isCA: false, lang: "en-US", ogLocale: "en_US" };
}

/**
 * Which domain owns a location page. US state pages and the USA hub live on erptitans.com only;
 * Canadian location pages live on erptitans.ca only. Their copy on the other domain points its
 * canonical at the owning domain and is left out of that domain's sitemap, so Google indexes one
 * strong URL instead of choosing between two near-identical ones (Search Console: "Duplicate,
 * Google chose different canonical than user") and spends its crawl on pages that can rank.
 * All other pages (home, services, guides, case studies, industries) stay regional pairs with hreflang.
 */
export function homeDomainFor(path: string): "ca" | "com" | null {
  const loc = locations.find((l) => `/${l.slug}` === path);
  if (!loc) return null;
  return loc.country === "Canada" ? "ca" : "com";
}

/** Per-page alternates: self-referencing canonical (resolved against the current domain) + hreflang pair. */
export function alternatesFor(path: string) {
  const p = path === "/" ? "" : path;
  const home = homeDomainFor(path);
  if (home) return { canonical: `${home === "ca" ? CA_URL : COM_URL}${p}` };
  return {
    canonical: path,
    languages: {
      "en-CA": `${CA_URL}${p}`,
      "en-US": `${COM_URL}${p}`,
      "x-default": `${COM_URL}${p}`,
    },
  };
}
