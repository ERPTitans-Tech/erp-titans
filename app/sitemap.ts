import type { MetadataRoute } from "next";
import { getSite, homeDomainFor, CA_URL, COM_URL } from "@/lib/site";
import { locations } from "@/lib/locations";
import { publishedCaseStudies } from "@/lib/case-studies";
import { odooServices } from "@/lib/odoo-services";
import { insights } from "@/lib/insights";

// Generated per domain: erptitans.ca lists .ca URLs, erptitans.com lists .com URLs.
// Shared pages carry the other domain as an hreflang alternate. Location pages are listed only on
// the domain that owns them (US pages on .com, Canadian pages on .ca; see homeDomainFor).

// Last-modified = when this deployment started, not the time of each request. A date that changes on
// every fetch tells Google nothing, so it learns to ignore lastmod; a deploy date is honest and useful.
const DEPLOYED_AT = new Date();
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { base, isCA } = await getSite();
  const here = isCA ? "ca" : "com";
  const page = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly") => ({
    url: `${base}${path}`,
    lastModified: DEPLOYED_AT,
    ...(homeDomainFor(path)
      ? {}
      : { alternates: { languages: { "en-CA": `${CA_URL}${path}`, "en-US": `${COM_URL}${path}`, "x-default": `${COM_URL}${path}` } } }),
    changeFrequency,
    priority,
  });

  const entries = [
    page("", 1.0, "weekly"),
    page("/odoo", 0.95),
    page("/odoo-partner-calgary", 0.95),
    page("/services", 0.9),
    ...odooServices.map((o) => page(`/${o.slug}`, 0.9)),
    page("/locations", 0.8),
    ...locations.filter((l) => l.slug !== "odoo-partner-calgary").map((l) => page(`/${l.slug}`, l.kind === "Country" ? 0.85 : 0.8)),
    page("/case-studies", 0.8, "weekly"),
    ...publishedCaseStudies().map((c) => page(`/case-studies/${c.slug}`, 0.8)),
    page("/insights", 0.8, "weekly"),
    ...insights.map((i) => page(`/insights/${i.slug}`, 0.8)),
    page("/industries/manufacturing", 0.8),
    page("/industries/distribution", 0.8),
    page("/industries/cannabis", 0.8),
    page("/about", 0.7),
    page("/contact", 0.8),
    page("/privacy-policy", 0.3, "yearly"),
    page("/terms-of-service", 0.3, "yearly"),
  ];

  // Drop location pages that belong to the other domain.
  return entries.filter((e) => {
    const owner = homeDomainFor(e.url.slice(base.length));
    return owner === null || owner === here;
  });
}
