import type { Metadata } from "next";
import LocationPage from "@/components/locations/LocationPage";
import { getLocation } from "@/lib/locations";

import { alternatesFor } from "@/lib/site";
const loc = getLocation("odoo-partner-ohio");

export const metadata: Metadata = {
  title: loc.title,
  description: loc.description,
  alternates: alternatesFor("/odoo-partner-ohio"),
  openGraph: { title: loc.title, description: loc.description, url: "/odoo-partner-ohio", images: ["/opengraph-image"] },
};

export default function OdooPartnerOhioPage() {
  return <LocationPage loc={loc} />;
}
