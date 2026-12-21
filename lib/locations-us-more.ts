// Additional US state pages (December 2026). Same standard as lib/locations.ts:
// genuinely local content (tax structure, time zone, industries, cities, FAQs), never a name swap.
// Tax is described by structure, not by rate, because rates change; Odoo setup is confirmed per client.

import type { Location } from "@/lib/location-types";

const IND = {
  manufacturing: "/industries/manufacturing",
  distribution: "/industries/distribution",
  cannabis: "/industries/cannabis",
  services: "/services",
};

const common = {
  kind: "State" as const,
  parent: "United States",
  country: "United States" as const,
};

export const moreUsLocations: Location[] = [
  /* ───────────────────────── ILLINOIS ───────────────────────── */
  {
    ...common,
    slug: "odoo-partner-illinois",
    place: "Illinois",
    placeFull: "Illinois, USA",
    title: "Odoo Partner in Illinois | Chicago Odoo Implementation",
    description:
      "Official Odoo Ready Partner serving Illinois manufacturers, distributors and growing SMEs in Chicago and across the state with Odoo implementation, migration, support and ERP recovery.",
    h1: "Official Odoo Partner in Illinois",
    subtitle:
      "Chicago sits at the center of North American freight and manufacturing. Illinois businesses need an ERP that keeps up with multi-site inventory, demanding customers and layered local taxes.",
    checklist: ["Official Odoo Partner", "Serving Illinois SMEs", "ERP Recovery Specialists"],
    intro: [
      "Illinois combines one of the country's largest manufacturing bases with a logistics network built around Chicago's rail yards, interstates and intermodal hubs. Food processors, fabricated-metal shops, plastics manufacturers and distributors all feel the same pressure: more SKUs, more locations and less tolerance for errors.",
      "As an official Odoo Ready Partner, we implement Odoo for Illinois businesses around how they actually run, and recover implementations that stalled. We start with your processes, then configure Odoo to match, so inventory, production and accounting finally work from the same numbers.",
    ],
    localPoints: [
      { title: "Layered local sales tax", text: "Illinois combines state and local retailers' occupation taxes, and Chicago and Cook County add their own, so the rate depends on where goods are delivered." },
      { title: "Freight and distribution hub", text: "Chicago-area operations often span several warehouses and cross-docks, which needs multi-warehouse inventory and accurate landed costs." },
      { title: "Central Time delivery", text: "Workshops and support run on Central Time business hours." },
    ],
    odooSetup: [
      "Illinois state and local tax by delivery address, or AvaTax for automated rates",
      "Multi-warehouse and cross-dock inventory across Chicagoland locations",
      "Manufacturing with lots, quality checks and actual costing",
      "EDI and carrier integrations for high-volume distribution",
    ],
    industries: [
      { name: "Manufacturing", description: "Production planning, quality and costing for Illinois food, metal and plastics manufacturers.", href: IND.manufacturing },
      { name: "Distribution & Logistics", description: "Warehouse, purchasing and fulfillment for Chicago's distribution and logistics operators.", href: IND.distribution },
      { name: "Professional & Field Services", description: "Projects, field service and billing for Illinois service businesses.", href: IND.services },
    ],
    cities: ["Chicago", "Aurora", "Naperville", "Joliet", "Rockford", "Elgin", "Peoria", "Springfield", "Schaumburg", "Champaign"],
    faqs: [
      { q: "Do you implement Odoo for businesses in Chicago?", a: "Yes. We work with businesses across Illinois, including Chicago and the suburbs, delivering remotely on Central Time with on-site sessions when a phase calls for it." },
      { q: "How does Odoo handle Illinois and Chicago sales tax?", a: "We configure state and local tax rules by delivery address, including Chicago and Cook County, or connect Odoo's AvaTax integration for automated rates. Your accountant confirms the obligations." },
      { q: "Can Odoo run several Chicago-area warehouses?", a: "Yes. Odoo handles multiple warehouses, transfers, replenishment rules and real-time stock across all of them." },
      { q: "Can you rescue a failing ERP implementation?", a: "Yes. ERP recovery is our core specialty. We audit, stabilize and complete stalled or underperforming implementations." },
    ],
  },

  /* ───────────────────────── GEORGIA ───────────────────────── */
  {
    ...common,
    slug: "odoo-partner-georgia",
    place: "Georgia",
    placeFull: "Georgia, USA",
    title: "Odoo Partner in Georgia | Atlanta Odoo Implementation",
    description:
      "Official Odoo Ready Partner serving Georgia manufacturers, distributors and growing businesses in Atlanta, Savannah and across the state with Odoo implementation and ERP recovery.",
    h1: "Official Odoo Partner in Georgia",
    subtitle:
      "From Atlanta's distribution corridor to the Port of Savannah, Georgia businesses move a lot of product. Their ERP has to keep stock, orders and costs accurate at that pace.",
    checklist: ["Official Odoo Partner", "Serving Georgia SMEs", "ERP Recovery Specialists"],
    intro: [
      "Georgia is one of the country's busiest logistics states. The Port of Savannah, Atlanta's airport and its interstate network make the state a natural base for distributors, food processors and manufacturers serving the Southeast and beyond.",
      "As an official Odoo Ready Partner, we help Georgia businesses implement Odoo properly or recover a rollout that didn't deliver. Every project starts with how your operation really works, so warehouse, purchasing, production and accounting run on one set of data.",
    ],
    localPoints: [
      { title: "State plus local sales tax", text: "Georgia adds county and special-purpose local taxes to the state rate, so tax depends on the delivery address." },
      { title: "Import and port logistics", text: "Businesses importing through Savannah need landed costs for freight and duty, and accurate inbound tracking." },
      { title: "Eastern Time delivery", text: "Workshops and support run on Eastern Time business hours." },
    ],
    odooSetup: [
      "Georgia state and local tax by delivery address, or AvaTax for automated rates",
      "Landed costs for import freight and duties",
      "Multi-warehouse inventory and barcode-driven picking",
      "Manufacturing and quality for food and consumer products",
    ],
    industries: [
      { name: "Distribution & Logistics", description: "Warehouse, import and fulfillment workflows for Georgia distributors.", href: IND.distribution },
      { name: "Manufacturing", description: "Production, quality and costing for Georgia food and consumer-goods manufacturers.", href: IND.manufacturing },
      { name: "Professional & Field Services", description: "Projects, field service and billing for Georgia service businesses.", href: IND.services },
    ],
    cities: ["Atlanta", "Savannah", "Augusta", "Columbus", "Macon", "Athens", "Alpharetta", "Marietta", "Gainesville", "Dalton"],
    faqs: [
      { q: "Do you implement Odoo for businesses in Atlanta?", a: "Yes. We work with businesses across Georgia, including metro Atlanta and Savannah, delivering remotely on Eastern Time with on-site sessions when needed." },
      { q: "Can Odoo handle import landed costs through Savannah?", a: "Yes. Odoo can add freight, duty and handling to inventory value as landed costs, so product margins stay accurate." },
      { q: "How does Odoo handle Georgia sales tax?", a: "We configure state and local tax rules by delivery address, or connect AvaTax for automated rates. Your accountant confirms the obligations." },
      { q: "Can you take over a stalled Odoo project?", a: "Yes. We regularly take over projects mid-stream, starting with an audit and a clear plan to stabilize and finish." },
    ],
  },

  /* ───────────────────────── WASHINGTON ───────────────────────── */
  {
    ...common,
    slug: "odoo-partner-washington",
    place: "Washington",
    placeFull: "Washington State, USA",
    title: "Odoo Partner in Washington State | Seattle Odoo Implementation",
    description:
      "Official Odoo Ready Partner serving Washington State manufacturers, distributors, food producers and cannabis businesses in Seattle, Tacoma and Spokane with Odoo implementation and ERP recovery.",
    h1: "Official Odoo Partner in Washington State",
    subtitle:
      "Washington businesses deal with a tax system unlike most states and supply chains that run through Pacific ports. Their ERP needs to handle both from day one.",
    checklist: ["Official Odoo Partner", "Serving Washington SMEs", "ERP Recovery Specialists"],
    intro: [
      "Washington's economy mixes aerospace suppliers, food and beverage producers, a regulated cannabis market and distribution businesses moving goods through the ports of Seattle and Tacoma.",
      "As an official Odoo Ready Partner, we implement and recover Odoo for Washington businesses with the state's specific requirements built in, starting from how your operation actually runs.",
    ],
    localPoints: [
      { title: "B&O tax plus destination sales tax", text: "Washington taxes gross receipts through its Business and Occupation tax and uses destination-based sales tax, so accounting and invoicing both need careful setup." },
      { title: "Regulated cannabis market", text: "Washington's cannabis producers and processors need lot traceability and state reporting built into everyday operations." },
      { title: "Pacific Time delivery", text: "Workshops and support run on Pacific Time business hours." },
    ],
    odooSetup: [
      "Destination-based sales tax by delivery address, or AvaTax for automated rates",
      "Reporting that supports B&O tax by classification",
      "Lot traceability and quality holds for food and cannabis",
      "Landed costs and multi-warehouse inventory for port-based supply chains",
    ],
    industries: [
      { name: "Manufacturing", description: "Production, traceability and costing for Washington manufacturers and food producers.", href: IND.manufacturing },
      { name: "Cannabis", description: "Seed-to-sale traceability, lab results and compliance reporting.", href: IND.cannabis },
      { name: "Distribution & Logistics", description: "Warehouse and fulfillment for Pacific Northwest distributors.", href: IND.distribution },
    ],
    cities: ["Seattle", "Tacoma", "Spokane", "Bellevue", "Everett", "Kent", "Vancouver", "Yakima", "Redmond", "Bellingham"],
    faqs: [
      { q: "Do you implement Odoo for businesses in Seattle?", a: "Yes. We work with businesses across Washington State, including Seattle, Tacoma and Spokane, delivering remotely on Pacific Time with on-site sessions when needed." },
      { q: "Can Odoo handle Washington's B&O tax?", a: "Odoo can record revenue by the classifications your accountant uses, which supports B&O reporting, alongside destination-based sales tax on invoices." },
      { q: "Do you work with Washington cannabis businesses?", a: "Yes. We have delivered a full Odoo ERP for a licensed cannabis producer, with lot traceability, lab results and compliance reporting." },
      { q: "Can you rescue a failing ERP implementation?", a: "Yes. ERP recovery is our core specialty. We audit, stabilize and complete stalled or underperforming implementations." },
    ],
  },

  /* ───────────────────────── COLORADO ───────────────────────── */
  {
    ...common,
    slug: "odoo-partner-colorado",
    place: "Colorado",
    placeFull: "Colorado, USA",
    title: "Odoo Partner in Colorado | Denver Odoo Implementation",
    description:
      "Official Odoo Ready Partner serving Colorado manufacturers, natural products and food producers, cannabis businesses and distributors in Denver, Boulder and Colorado Springs with Odoo implementation and ERP recovery.",
    h1: "Official Odoo Partner in Colorado",
    subtitle:
      "Colorado is home to a thriving natural products, food and beverage, and cannabis industry, and to one of the most complex local sales-tax systems in the country.",
    checklist: ["Official Odoo Partner", "Serving Colorado SMEs", "ERP Recovery Specialists"],
    intro: [
      "Colorado businesses range from natural products and craft food producers along the Front Range to outdoor-equipment manufacturers and a mature regulated cannabis market. Many grow fast, and the systems that got them started stop keeping up.",
      "As an official Odoo Ready Partner on Mountain Time, we implement and recover Odoo for Colorado businesses, with batch production, traceability and the state's local tax complexity built in.",
    ],
    localPoints: [
      { title: "Home-rule city sales tax", text: "Many Colorado cities administer their own sales tax separately from the state, so tax setup must follow the delivery location closely." },
      { title: "Natural products and food", text: "Front Range natural products and food makers need batch yield, wastage and lot traceability in their ERP." },
      { title: "Mountain Time, same as Calgary", text: "Our team works on Mountain Time, the same business hours as Colorado." },
    ],
    odooSetup: [
      "State and home-rule city sales tax by delivery address, or AvaTax for automated rates",
      "Batch manufacturing with yield, scrap and actual costing",
      "Lot traceability and quality holds for food, natural products and cannabis",
      "Multi-channel sales: wholesale, retail and e-commerce",
    ],
    industries: [
      { name: "Manufacturing", description: "Batch production, yield and costing for Colorado food and natural products makers.", href: IND.manufacturing },
      { name: "Cannabis", description: "Seed-to-sale traceability, lab results and compliance reporting.", href: IND.cannabis },
      { name: "Distribution & Logistics", description: "Warehouse and fulfillment for Colorado distributors and brands.", href: IND.distribution },
    ],
    cities: ["Denver", "Colorado Springs", "Aurora", "Fort Collins", "Boulder", "Lakewood", "Longmont", "Loveland", "Pueblo", "Grand Junction"],
    faqs: [
      { q: "Do you implement Odoo for businesses in Denver?", a: "Yes. We work with businesses across Colorado, and we share Mountain Time business hours, which makes workshops and support easy to schedule." },
      { q: "How does Odoo handle Colorado home-rule sales tax?", a: "We configure tax by delivery location, including home-rule cities, or connect AvaTax for automated rates. Your accountant confirms where you need to file." },
      { q: "Is Odoo a good fit for natural products manufacturers?", a: "Yes. Odoo Manufacturing tracks batch yield, wastage and actual cost, and lots link every finished unit to its ingredients. See our herbal products manufacturer case study." },
      { q: "Do you work with Colorado cannabis businesses?", a: "Yes. We have delivered a full Odoo ERP for a licensed cannabis producer, with lot traceability, lab results and compliance reporting." },
    ],
  },

  /* ───────────────────────── OHIO ───────────────────────── */
  {
    ...common,
    slug: "odoo-partner-ohio",
    place: "Ohio",
    placeFull: "Ohio, USA",
    title: "Odoo Partner in Ohio | Columbus, Cleveland, Cincinnati Odoo",
    description:
      "Official Odoo Ready Partner serving Ohio manufacturers and distributors in Columbus, Cleveland and Cincinnati with Odoo implementation, migration, support and ERP recovery.",
    h1: "Official Odoo Partner in Ohio",
    subtitle:
      "Ohio's manufacturers and distributors run on tight margins and long supplier chains. An ERP that shows real cost and real stock makes the difference.",
    checklist: ["Official Odoo Partner", "Serving Ohio SMEs", "ERP Recovery Specialists"],
    intro: [
      "Ohio remains one of the strongest manufacturing states in the country, with automotive suppliers, polymer and plastics producers, metal fabricators and food processors, plus distribution businesses serving much of the Midwest and East.",
      "As an official Odoo Ready Partner, we implement Odoo for Ohio businesses around how the shop floor and warehouse actually work, and we recover projects that stalled.",
    ],
    localPoints: [
      { title: "State plus county sales tax", text: "Ohio adds county and transit taxes to the state rate, so tax depends on where goods are delivered." },
      { title: "Supplier-heavy manufacturing", text: "Automotive and industrial suppliers need routings, quality checks and lot or serial traceability for their customers." },
      { title: "Eastern Time delivery", text: "Workshops and support run on Eastern Time business hours." },
    ],
    odooSetup: [
      "Ohio state and county tax by delivery address, or AvaTax for automated rates",
      "Manufacturing with routings, work centers and quality control points",
      "Lot and serial traceability for supplier requirements",
      "Standard vs actual costing and margin by product",
    ],
    industries: [
      { name: "Manufacturing", description: "Production planning, quality and costing for Ohio manufacturers and suppliers.", href: IND.manufacturing },
      { name: "Distribution & Logistics", description: "Warehouse, purchasing and fulfillment for Ohio distributors.", href: IND.distribution },
      { name: "Professional & Field Services", description: "Projects, field service and billing for Ohio service businesses.", href: IND.services },
    ],
    cities: ["Columbus", "Cleveland", "Cincinnati", "Toledo", "Akron", "Dayton", "Canton", "Youngstown", "Mansfield", "Lima"],
    faqs: [
      { q: "Do you implement Odoo for businesses in Columbus, Cleveland and Cincinnati?", a: "Yes. We work with businesses across Ohio, delivering remotely on Eastern Time with on-site sessions when a phase calls for it." },
      { q: "Can Odoo meet automotive supplier traceability requirements?", a: "Odoo supports lot and serial numbers, quality control points and full traceability from raw material to shipped product. We configure it around your customers' requirements." },
      { q: "How does Odoo handle Ohio sales tax?", a: "We configure state and county tax rules by delivery address, or connect AvaTax for automated rates. Your accountant confirms the obligations." },
      { q: "Can you rescue a failing ERP implementation?", a: "Yes. ERP recovery is our core specialty. We audit, stabilize and complete stalled or underperforming implementations." },
    ],
  },

  /* ───────────────────────── PENNSYLVANIA ───────────────────────── */
  {
    ...common,
    slug: "odoo-partner-pennsylvania",
    place: "Pennsylvania",
    placeFull: "Pennsylvania, USA",
    title: "Odoo Partner in Pennsylvania | Philadelphia, Pittsburgh Odoo",
    description:
      "Official Odoo Ready Partner serving Pennsylvania manufacturers, food producers and distributors in Philadelphia, Pittsburgh and the Lehigh Valley with Odoo implementation and ERP recovery.",
    h1: "Official Odoo Partner in Pennsylvania",
    subtitle:
      "Pennsylvania's food producers, manufacturers and Lehigh Valley distributors need an ERP that tracks every batch, every pallet and every cost.",
    checklist: ["Official Odoo Partner", "Serving Pennsylvania SMEs", "ERP Recovery Specialists"],
    intro: [
      "Pennsylvania has deep roots in food processing, metals and industrial manufacturing, and the Lehigh Valley and Harrisburg areas have become major distribution hubs for the Northeast.",
      "As an official Odoo Ready Partner, we implement Odoo for Pennsylvania businesses and recover implementations that didn't deliver, starting with how your operation actually works.",
    ],
    localPoints: [
      { title: "State tax with local add-ons", text: "Pennsylvania's state sales tax has local additions in Allegheny County and Philadelphia, so tax depends on the delivery address." },
      { title: "Food production", text: "Food and snack producers need batch yield, wastage tracking and lot traceability for recalls." },
      { title: "Eastern Time delivery", text: "Workshops and support run on Eastern Time business hours." },
    ],
    odooSetup: [
      "Pennsylvania state and local tax by delivery address, or AvaTax for automated rates",
      "Batch manufacturing with yield, scrap and actual costing",
      "Lot traceability and recall readiness for food producers",
      "Multi-warehouse distribution across Lehigh Valley and Harrisburg sites",
    ],
    industries: [
      { name: "Manufacturing", description: "Batch production, quality and costing for Pennsylvania food and industrial manufacturers.", href: IND.manufacturing },
      { name: "Distribution & Logistics", description: "Warehouse and fulfillment for Northeast distribution hubs.", href: IND.distribution },
      { name: "Professional & Field Services", description: "Projects, field service and billing for Pennsylvania service businesses.", href: IND.services },
    ],
    cities: ["Philadelphia", "Pittsburgh", "Allentown", "Bethlehem", "Harrisburg", "Lancaster", "Reading", "Erie", "Scranton", "York"],
    faqs: [
      { q: "Do you implement Odoo for businesses in Philadelphia and Pittsburgh?", a: "Yes. We work with businesses across Pennsylvania, delivering remotely on Eastern Time with on-site sessions when needed." },
      { q: "Is Odoo a good fit for food manufacturers?", a: "Yes. Odoo tracks batch yield, wastage, lots and actual cost. See our herbal products manufacturer case study for an example." },
      { q: "How does Odoo handle Pennsylvania local sales tax?", a: "We configure state and local tax rules by delivery address, including Allegheny County and Philadelphia, or connect AvaTax for automated rates." },
      { q: "Can you take over a stalled Odoo project?", a: "Yes. We regularly take over projects mid-stream, starting with an audit and a clear plan to stabilize and finish." },
    ],
  },

  /* ───────────────────────── MICHIGAN ───────────────────────── */
  {
    ...common,
    slug: "odoo-partner-michigan",
    place: "Michigan",
    placeFull: "Michigan, USA",
    title: "Odoo Partner in Michigan | Detroit, Grand Rapids Odoo",
    description:
      "Official Odoo Ready Partner serving Michigan manufacturers, food producers, cannabis businesses and distributors from Detroit to Grand Rapids with Odoo implementation and ERP recovery.",
    h1: "Official Odoo Partner in Michigan",
    subtitle:
      "Automotive suppliers, furniture makers, food processors and licensed cannabis operators all need the same thing from an ERP: traceable production, accurate stock and a true cost per product.",
    checklist: ["Official Odoo Partner", "Serving Michigan SMEs", "ERP Recovery Specialists"],
    intro: [
      "Automotive is Michigan's largest manufacturing subsector, but it is far from the only one. Metal fabrication, machinery, chemicals and food and beverage production all run deep, and West Michigan adds office furniture, plastics and medical devices. Many of these are small and mid-sized plants supplying much larger customers, where a late shipment or a missing lot record is a serious problem.",
      "As an official Odoo Ready Partner, we implement Odoo for Michigan businesses around how the plant, warehouse and office actually work, and we recover projects that stalled. We map your processes first, then configure Odoo so purchasing, production, quality and accounting share one set of numbers.",
    ],
    localPoints: [
      { title: "One statewide sales tax", text: "Michigan has no city or county sales tax. The work is in the exemptions: resale and industrial processing sales need the right tax treatment and exemption paperwork you can find later." },
      { title: "Supplier-tier manufacturing", text: "Suppliers to automotive and furniture manufacturers work to customer release schedules, with outside processing, revision control and lot traceability to manage." },
      { title: "Licensed cannabis market", text: "Michigan tracks cannabis through Metrc, and a wholesale tax on adult-use product took effect in January 2026, so inventory, invoicing and accounting have to agree." },
      { title: "Eastern Time delivery", text: "Workshops and support run on Eastern Time business hours, or Central Time for the western Upper Peninsula counties that use it." },
    ],
    odooSetup: [
      "Michigan sales and use tax, with fiscal positions for resale, industrial processing and other exempt customers",
      "Bills of materials, routings and subcontracting for outside steps such as plating, coating or heat treating",
      "Quality control points with lot and serial traceability from raw material to shipment",
      "Batch production with yield, expiry dates and recall tracing for food and beverage producers",
    ],
    industries: [
      { name: "Manufacturing", description: "Production planning, quality and costing for Michigan automotive suppliers, metal, furniture and food manufacturers.", href: IND.manufacturing },
      { name: "Cannabis", description: "Lot traceability, lab results, costing and wholesale invoicing for Michigan licensees.", href: IND.cannabis },
      { name: "Distribution & Logistics", description: "Warehouse, purchasing and fulfillment for Michigan distributors, including cross-border trade with Ontario.", href: IND.distribution },
    ],
    cities: ["Detroit", "Grand Rapids", "Warren", "Sterling Heights", "Ann Arbor", "Lansing", "Kalamazoo", "Holland", "Saginaw", "Traverse City"],
    faqs: [
      { q: "Do you implement Odoo for businesses in Detroit and Grand Rapids?", a: "Yes. We serve businesses across Michigan, including Metro Detroit, Grand Rapids and the lakeshore, delivering remotely on Eastern Time with on-site sessions when a phase calls for it." },
      { q: "How does Odoo handle Michigan sales tax and the industrial processing exemption?", a: "Michigan has no local sales taxes, so the tax itself is simple to set up. We use fiscal positions to apply the right treatment to exempt customers and keep their certificates on the customer record. If you also sell into other states, AvaTax can automate those rates. Your accountant confirms which sales qualify." },
      { q: "Can Odoo work for an automotive supplier?", a: "Yes, for many small and mid-sized suppliers. Odoo covers routings, subcontracting, quality checks and lot or serial traceability. Customer EDI, release schedules and labels usually need an integration, so we review those requirements before confirming scope." },
      { q: "Does Odoo replace Metrc for Michigan cannabis businesses?", a: "No. Metrc remains the state's tracking system. Odoo runs the business around it: production, costing, lab results, sales and accounting. We have delivered a full Odoo ERP for a licensed cannabis producer in Canada, and for Michigan we plan the Metrc data flow and the wholesale tax treatment with you and your accountant." },
      { q: "Can you take over a stalled Odoo project in Michigan?", a: "Yes. ERP recovery is our core specialty. We start with an audit of the configuration, data and custom code, then agree a clear plan to stabilize and finish." },
    ],
  },
];
