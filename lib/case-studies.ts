// Central registry of case studies.
// Everything that lists case studies reads from here: the /case-studies index, the
// "Case Studies" menu in the navbar (desktop and mobile) and the sitemap.
// Adding a new case study = add an entry here + create app/case-studies/<slug>/page.tsx.
// It appears everywhere automatically once `published` is true.

export type CaseStudySummary = {
  slug: string;
  client: string;
  industry: string;
  location: string;
  engagement: string;
  headline: string;
  summary: string;
  tags: string[];
  apps: { name: string; icon: string }[];
  /** short label and one-liner for the navbar menu */
  nav: { label: string; description: string };
  /** false = internal review only: hidden from the index and sitemap, noindex, needs ?review=REVIEW_KEY */
  published: boolean;
};

/** Shared key for reviewing unpublished case studies: /case-studies/<slug>?review=<REVIEW_KEY> */
export const REVIEW_KEY = "et-review-h7q4";

export const publishedCaseStudies = () => caseStudies.filter((c) => c.published);

export const caseStudies: CaseStudySummary[] = [
  {
    slug: "top-tier-cannabis-brand",
    nav: { label: "Top-Tier Cannabis Brand", description: "Odoo ERP, COA & CTLS compliance" },
    client: "Top-Tier Cannabis Brand",
    industry: "Cannabis",
    location: "Alberta, Canada",
    engagement: "Full-Cycle Odoo Implementation",
    headline: "End-to-end Odoo ERP for a leader in 1 g and 0.4 g pre-rolls",
    summary:
      "A fully integrated Odoo ERP for a top-tier Canadian cannabis brand and its sister brands, covering procurement, seed-to-sale traceability, Certificate of Analysis management, manufacturing, consignment sales, field CRM, cannabis-compliant accounting and Health Canada CTLS reporting, with Power BI analytics on top.",
    tags: ["Odoo", "Cannabis", "COA Management", "CTLS Reporting", "Lot Traceability", "Power BI"],
    apps: [
      { name: "Purchase", icon: "purchase" },
      { name: "Quality", icon: "quality_control" },
      { name: "Inventory", icon: "stock" },
      { name: "Manufacturing", icon: "mrp" },
      { name: "Sales", icon: "sale_management" },
      { name: "Accounting", icon: "accountant" },
    ],
    published: true,
  },
  {
    slug: "herbal-products-manufacturer",
    nav: { label: "Herbal Products Manufacturer", description: "Batch yield, wastage & product costing" },
    client: "Herbal Products Manufacturer",
    industry: "Manufacturing",
    location: "Mountain West, United States",
    engagement: "Odoo Manufacturing, Inventory & Accounting",
    headline: "Batch-level yield, loss and cost visibility for a herbal products, foods and natural oils manufacturer",
    summary:
      "Odoo Manufacturing, Inventory and Accounting implemented to connect batch output, production losses and product costs: batch-level yield tracking, planned-versus-actual consumption, scrap and wastage recording, standard-versus-actual costing and product-wise profitability.",
    tags: ["Odoo", "Manufacturing", "Batch Yield", "Wastage Tracking", "Product Costing", "Profitability"],
    apps: [
      { name: "Manufacturing", icon: "mrp" },
      { name: "Inventory", icon: "stock" },
      { name: "Accounting", icon: "accountant" },
    ],
    published: true,
  },
];
