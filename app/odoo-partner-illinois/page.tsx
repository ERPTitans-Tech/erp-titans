import type { Metadata } from "next";
import LocationPage from "@/components/locations/LocationPage";
import { getLocation } from "@/lib/locations";

import { alternatesFor } from "@/lib/site";
const loc = getLocation("odoo-partner-illinois");

export const metadata: Metadata = {
  title: loc.title,
  description: loc.description,
  alternates: alternatesFor("/odoo-partner-illinois"),
  openGraph: { title: loc.title, description: loc.description, url: "/odoo-partner-illinois", images: ["/opengraph-image"] },
};

export default function OdooPartnerIllinoisPage() {
  return <LocationPage loc={loc} />;
}
