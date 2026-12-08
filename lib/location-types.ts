// Shared location types (kept separate so additional location files can import them without a cycle).

export type LocationKind = "City" | "State" | "Country";

export type Location = {
  slug: string;
  kind: LocationKind;
  place: string; // e.g. "Calgary"
  placeFull: string; // e.g. "Calgary, Alberta"
  parent?: string; // e.g. "Alberta" or "United States"
  country: "Canada" | "United States";
  title: string; // <title> (brand suffix added by layout template)
  description: string;
  h1: string;
  subtitle: string;
  checklist: string[];
  intro: string[];
  localPoints: { title: string; text: string }[];
  odooSetup: string[];
  industries: { name: string; description: string; href: string }[];
  cities: string[];
  faqs: { q: string; a: string }[];
};

