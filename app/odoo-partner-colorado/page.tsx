import type { Metadata } from "next";
import LocationPage from "@/components/locations/LocationPage";
import { getLocation } from "@/lib/locations";

import { alternatesFor } from "@/lib/site";
const loc = getLocation("odoo-partner-colorado");

export const metadata: Metadata = {
  title: loc.title,
  description: loc.description,
  alternates: alternatesFor("/odoo-partner-colorado"),
  openGraph: { title: loc.title, description: loc.description, url: "/odoo-partner-colorado", images: ["/opengraph-image"] },
};

export default function OdooPartnerColoradoPage() {
  return <LocationPage loc={loc} />;
}
