import type { Metadata } from "next";
import LocationPage from "@/components/locations/LocationPage";
import { getLocation } from "@/lib/locations";

import { alternatesFor } from "@/lib/site";
const loc = getLocation("odoo-partner-washington");

export const metadata: Metadata = {
  title: loc.title,
  description: loc.description,
  alternates: alternatesFor("/odoo-partner-washington"),
  openGraph: { title: loc.title, description: loc.description, url: "/odoo-partner-washington", images: ["/opengraph-image"] },
};

export default function OdooPartnerWashingtonPage() {
  return <LocationPage loc={loc} />;
}
