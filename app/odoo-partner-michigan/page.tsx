import type { Metadata } from "next";
import LocationPage from "@/components/locations/LocationPage";
import { getLocation } from "@/lib/locations";

import { alternatesFor } from "@/lib/site";
const loc = getLocation("odoo-partner-michigan");

export const metadata: Metadata = {
  title: loc.title,
  description: loc.description,
  alternates: alternatesFor("/odoo-partner-michigan"),
  openGraph: { title: loc.title, description: loc.description, url: "/odoo-partner-michigan", images: ["/opengraph-image"] },
};

export default function OdooPartnerMichiganPage() {
  return <LocationPage loc={loc} />;
}
