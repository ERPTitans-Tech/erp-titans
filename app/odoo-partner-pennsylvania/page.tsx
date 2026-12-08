import type { Metadata } from "next";
import LocationPage from "@/components/locations/LocationPage";
import { getLocation } from "@/lib/locations";

import { alternatesFor } from "@/lib/site";
const loc = getLocation("odoo-partner-pennsylvania");

export const metadata: Metadata = {
  title: loc.title,
  description: loc.description,
  alternates: alternatesFor("/odoo-partner-pennsylvania"),
  openGraph: { title: loc.title, description: loc.description, url: "/odoo-partner-pennsylvania", images: ["/opengraph-image"] },
};

export default function OdooPartnerPennsylvaniaPage() {
  return <LocationPage loc={loc} />;
}
