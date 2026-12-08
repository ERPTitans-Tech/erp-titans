import type { Metadata } from "next";
import LocationPage from "@/components/locations/LocationPage";
import { getLocation } from "@/lib/locations";

import { alternatesFor } from "@/lib/site";
const loc = getLocation("odoo-partner-georgia");

export const metadata: Metadata = {
  title: loc.title,
  description: loc.description,
  alternates: alternatesFor("/odoo-partner-georgia"),
  openGraph: { title: loc.title, description: loc.description, url: "/odoo-partner-georgia", images: ["/opengraph-image"] },
};

export default function OdooPartnerGeorgiaPage() {
  return <LocationPage loc={loc} />;
}
