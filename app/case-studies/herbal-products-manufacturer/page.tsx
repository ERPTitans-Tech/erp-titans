import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, ChevronRight } from "lucide-react";
import CTA from "@/components/home/CTA";
import Tick from "@/components/ui/Tick";
import SectionHeader, { SectionLabel } from "@/components/ui/SectionHeader";
import JsonLd from "@/components/seo/JsonLd";
import Photo from "@/components/ui/Photo";
import IndustryFlow from "@/components/industries/IndustryFlow";
import { HeroDataGraph, type OrbitNode } from "@/components/case-studies/CannabisInteractive";
import {
  BatchYieldExplorer,
  CostingExplorer,
  ProfitabilityRanking,
  TargetModel,
  TargetHeadlines,
} from "@/components/case-studies/HerbalInteractive";
import { alternatesFor, getSite } from "@/lib/site";
import { caseStudies, REVIEW_KEY } from "@/lib/case-studies";
import type { FlowStep } from "@/lib/industry-extras";

const SLUG = "herbal-products-manufacturer";
const PATH = `/case-studies/${SLUG}`;
const entry = caseStudies.find((c) => c.slug === SLUG)!;

// ─── Review gate ───────────────────────────────────────────────────────────────
// While `published` is false in lib/case-studies.ts this page is only served with
// ?review=<REVIEW_KEY>, is marked noindex, and is left out of the sitemap and the
// case-studies index. Flip `published` to true to launch it.

type Props = { searchParams: Promise<{ [k: string]: string | string[] | undefined }> };

const TITLE = "Case Study: Odoo Manufacturing for a Herbal Products Manufacturer";
const DESCRIPTION =
  "How ERP Titans implemented Odoo Manufacturing, Inventory and Accounting for a US herbal products, herbal foods and natural oils manufacturer: batch-level yield tracking, production loss and wastage management, standard-vs-actual costing and product-wise profitability.";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: TITLE,
    description: DESCRIPTION,
    keywords: [
      "Odoo manufacturing case study",
      "herbal products ERP",
      "natural oils manufacturing ERP",
      "Odoo batch yield tracking",
      "Odoo standard vs actual costing",
      "food manufacturing ERP",
      "Odoo partner USA",
    ],
    alternates: alternatesFor(PATH),
    openGraph: { title: TITLE, description: DESCRIPTION, type: "article" },
    robots: entry.published ? { index: true, follow: true } : { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  };
}

const facts = [
  { label: "Client", value: "Specialist herbal products manufacturer (name confidential)" },
  { label: "Products", value: "Herbal products, herbal foods and natural oils" },
  { label: "Location", value: "Mountain West, United States" },
  { label: "Platform", value: "Odoo" },
  { label: "Modules", value: "Manufacturing, Inventory, Accounting" },
  { label: "Focus", value: "Batch yield, losses, costing and product profitability" },
];

const heroScope = [
  "Batch-level yield tracking",
  "Planned vs actual consumption",
  "Scrap and wastage recording",
  "Raw material and finished goods stock",
  "Standard vs actual costing",
  "Product-wise profitability",
];

const odooApps = [
  { name: "Manufacturing", icon: "/odoo-icons/svg/mrp.svg" },
  { name: "Inventory", icon: "/odoo-icons/svg/stock.svg" },
  { name: "Accounting", icon: "/odoo-icons/svg/accountant.svg" },
];

const orbit: OrbitNode[] = [
  { id: "raw", label: "Raw herbs & oils", icon: "/odoo-icons/svg/stock.svg", x: 21, y: 17 },
  { id: "batch", label: "Batches", icon: "/odoo-icons/svg/mrp.svg", x: 79, y: 17 },
  { id: "scrap", label: "Scrap & wastage", icon: "/odoo-icons/svg/quality_control.svg", x: 15, y: 52 },
  { id: "fg", label: "Finished goods", icon: "/odoo-icons/svg/stock.svg", x: 85, y: 52 },
  { id: "cost", label: "Costing", icon: "/odoo-icons/svg/accountant.svg", x: 24, y: 86 },
  { id: "profit", label: "Profitability", icon: "", x: 76, y: 86 },
];

const challenges = [
  {
    title: "Production yield",
    text: "Understanding how raw material inputs translate into finished product output, batch by batch, when natural ingredients never behave exactly the same twice.",
    wide: true,
  },
  { title: "Operational efficiency", text: "Better coordination between raw material availability, inventory and what manufacturing actually needs." },
  { title: "Loss and wastage", text: "Comparing planned versus actual consumption and output, and recording scrap and wastage where it happens." },
  { title: "Product costing", text: "Seeing raw material and manufacturing cost components, and comparing standard costs with actual costs." },
  { title: "Profitability and pricing", text: "Product-wise profitability visibility to support better pricing decisions and margin management." },
];

const transformation: FlowStep[] = [
  {
    title: "Raw material consumption",
    app: "stock",
    appName: "Inventory",
    text: "Herbs, oils and other natural ingredients are issued to production against the bill of materials, so every gram consumed is recorded against a batch.",
    record: { ref: "WH/RM/00318", status: "Issued", tone: "sky", rows: [["Material", "Dried botanical, milled"], ["Issued to", "Batch B-2041"], ["Quantity", "500 kg"]] },
  },
  {
    title: "Batch production",
    app: "mrp",
    appName: "Manufacturing",
    text: "Each batch runs as a manufacturing order with planned quantities, so the plan and what actually happened sit side by side.",
    record: { ref: "MO/B-2041", status: "In progress", tone: "amber", rows: [["Product", "Herbal tea blend"], ["Planned output", "400 kg"], ["Operations", "Mill · Blend · Pack"]] },
  },
  {
    title: "Yield and losses",
    app: "quality_control",
    appName: "Manufacturing",
    text: "Actual output, scrap and wastage are recorded at the batch, giving a clear yield figure and the reason behind any variance.",
    record: { ref: "Batch B-2041", status: "Reviewed", tone: "green", rows: [["Actual output", "388 kg"], ["Scrap recorded", "62 kg"], ["Yield vs plan", "−2.4 pts"]] },
  },
  {
    title: "Finished goods",
    app: "stock",
    appName: "Inventory",
    text: "Finished output moves into stock with accurate quantities, so availability and inventory value reflect what was really produced.",
    record: { ref: "WH/FG/00412", status: "In stock", tone: "green", rows: [["Product", "Herbal tea blend"], ["Received", "388 kg"], ["Location", "Finished goods"]] },
  },
  {
    title: "Manufacturing costs",
    app: "accountant",
    appName: "Accounting",
    text: "Material, labour and overhead roll into the actual cost of each batch and can be compared with the standard cost.",
    record: { ref: "Cost analysis", status: "Posted", tone: "green", rows: [["Standard cost", "$9.40 / unit"], ["Actual cost", "$10.20 / unit"], ["Main driver", "Losses above plan"]] },
  },
  {
    title: "Product profitability",
    app: "accountant",
    appName: "Accounting",
    text: "Actual costs meet selling prices, product by product, so management can see margin clearly and price with confidence.",
    record: { ref: "Profitability", status: "Ready", tone: "green", rows: [["Selling price", "$14.00"], ["Actual margin", "27.1%"], ["Action", "Review pricing"]] },
  },
];

const approach = [
  {
    app: "Manufacturing & Inventory",
    icon: "/odoo-icons/svg/mrp.svg",
    title: "Connected manufacturing and inventory",
    points: ["Structured manufacturing workflows", "Raw material inventory visibility", "Consumption against manufacturing requirements", "Finished goods output and stock positions"],
  },
  {
    app: "Manufacturing",
    icon: "/odoo-icons/svg/mrp.svg",
    title: "Batch-level yield tracking",
    points: ["Material consumption and output per batch", "Planned vs actual comparison", "Visibility into yield variation", "Performance review across batches"],
  },
  {
    app: "Manufacturing",
    icon: "/odoo-icons/svg/quality_control.svg",
    title: "Loss and wastage management",
    points: ["Planned vs actual consumption and output", "Scrap and wastage recorded at source", "Production variances identified", "Impact on material utilisation and cost"],
  },
  {
    app: "Accounting",
    icon: "/odoo-icons/svg/accountant.svg",
    title: "Costing and product profitability",
    points: ["Raw material and manufacturing cost components", "Standard vs actual costing", "Product-wise profitability analysis", "Better-informed pricing decisions"],
  },
  {
    app: "Accounting",
    icon: "/odoo-icons/svg/accountant.svg",
    title: "Integrated accounting",
    points: ["Operational transactions linked to finance", "Inventory and manufacturing costs in one view", "A clearer picture of business performance"],
  },
];

const value = [
  { title: "Batch-level yield visibility", text: "A structured way to review material consumption and finished output by batch." },
  { title: "Improved loss awareness", text: "Planned-versus-actual tracking and scrap recording make production variances visible." },
  { title: "Stronger cost visibility", text: "Standard-versus-actual costing shows where and why manufacturing costs differ." },
  { title: "Product profitability insight", text: "Product-wise margins support more informed commercial and pricing decisions." },
  { title: "Better-connected operations", text: "Manufacturing, inventory and accounting work in one integrated Odoo environment." },
];

export default async function HerbalManufacturerCaseStudyPage({ searchParams }: Props) {
  const sp = await searchParams;
  if (!entry.published && sp.review !== REVIEW_KEY) notFound();

  const { base } = await getSite();
  const url = `${base}${PATH}`;
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: TITLE,
      description: DESCRIPTION,
      about: ["Odoo", "Manufacturing ERP", "Production yield", "Manufacturing costing"],
      author: { "@type": "Organization", name: "ERP Titans Inc", url: base },
      publisher: { "@type": "Organization", name: "ERP Titans Inc", logo: { "@type": "ImageObject", url: `${base}/logo.png` } },
      mainEntityOfPage: url,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: base },
        { "@type": "ListItem", position: 2, name: "Case Studies", item: `${base}/case-studies` },
        { "@type": "ListItem", position: 3, name: "Herbal Products Manufacturer", item: url },
      ],
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <JsonLd data={schema} />

      {!entry.published && (
        <div className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white shadow-lg">
          Internal review · not published
        </div>
      )}

      {/* ───────── Hero ───────── */}
      <section className="relative pt-32 lg:pt-36 pb-16 lg:pb-20 bg-[#F8FAFC] overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-sky-100/50 blur-[120px]" />
          <div className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] rounded-full bg-green-50/60 blur-[100px]" />
        </div>

        <div className="max-w-[1280px] max-w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm font-medium text-[#64748B] mb-8">
            <Link href="/case-studies" className="hover:text-[#003D82] transition-colors">
              Case Studies
            </Link>
            <ChevronRight size={14} />
            <span className="text-[#0F172A]">Herbal Products Manufacturer</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] xl:grid-cols-[1.35fr_1fr] gap-12 lg:gap-14">
            <div className="flex flex-col">
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="inline-flex items-center rounded-full bg-green-50 text-[#16A34A] px-3 py-1 text-xs font-bold uppercase tracking-wider">
                  Manufacturing
                </span>
                <span className="inline-flex items-center rounded-full bg-blue-50 text-[#003D82] px-3 py-1 text-xs font-bold uppercase tracking-wider">
                  Odoo Implementation
                </span>
                <span className="inline-flex items-center rounded-full bg-amber-50 text-amber-700 px-3 py-1 text-xs font-bold uppercase tracking-wider">
                  United States
                </span>
              </div>
              <h1 className="text-[36px] md:text-[52px] font-[800] text-[#003D82] tracking-tight leading-[1.08] mb-6">
                Yield, Cost and Profit Visibility for a Herbal Products Manufacturer
              </h1>
              <p className="text-lg md:text-xl text-[#475569] leading-relaxed font-medium max-w-2xl mb-6">
                A specialist manufacturer of herbal products, herbal foods and natural oils in the Mountain West region of the
                United States. We implemented Odoo Manufacturing, Inventory and Accounting to connect batch output, production
                losses and product costs in one system.
              </p>
              <div className="rounded-[20px] bg-white p-6 shadow-[0_8px_30px_rgba(15,23,42,0.05)] ring-1 ring-[#E2E8F0]">
                <div className="mb-4 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0EA5E9]">What the platform covers</div>
                <ul className="grid grid-cols-1 gap-x-6 gap-y-3.5 sm:grid-cols-2">
                  {heroScope.map((x) => (
                    <li key={x} className="flex items-start gap-2.5 text-[15px] font-medium leading-snug text-[#334155]">
                      <Tick tone="green" className="mt-0.5" />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#E2E8F0] pt-5">
                  <span className="mr-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#94A3B8]">Built on Odoo</span>
                  {odooApps.map((a) => (
                    <span key={a.name} className="inline-flex items-center gap-2 rounded-xl bg-[#F8FAFC] px-2.5 py-1.5 text-[12.5px] font-semibold text-[#334155] ring-1 ring-[#E2E8F0]">
                      <Image src={a.icon} alt="" width={50} height={50} className="h-5 w-5" />
                      {a.name}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-auto lg:pt-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#003D82] px-6 py-3.5 font-semibold text-white hover:bg-[#002B5C] transition-colors"
                >
                  Discuss a similar project <ArrowRight size={17} />
                </Link>
                <Link
                  href="/industries/manufacturing"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-[#003D82] ring-1 ring-[#CBD5E1] hover:ring-[#94A3B8] transition-colors"
                >
                  Manufacturing ERP expertise
                </Link>
              </div>
            </div>

            {/* Client card */}
            <div className="flex flex-col rounded-[24px] overflow-hidden shadow-[0_20px_50px_rgba(15,23,42,0.22)] border border-gray-100 bg-white">
              <HeroDataGraph nodes={orbit} outId="profit" hubLabel="Production meets finance" />
              <div className="flex flex-1 flex-col justify-center bg-white p-7">
                <h2 className="text-sm font-bold uppercase tracking-[0.15em] text-[#64748B] mb-5">At a Glance</h2>
                <dl className="space-y-3.5">
                  {facts.map((f) => (
                    <div key={f.label} className="grid grid-cols-[105px_1fr] gap-3 text-[14.5px]">
                      <dt className="font-semibold text-[#64748B]">{f.label}</dt>
                      <dd className="font-semibold text-[#0F172A]">{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          <p className="mt-6 border-l-2 border-[#003D82]/30 pl-4 text-sm leading-relaxed text-[#64748B]">
            Charts, batch records and performance figures on this page illustrate how the system works and the targets it supports. They use sample values, not measured client results. Photography is representative.
          </p>
        </div>
      </section>

      {/* ───────── Challenge ───────── */}
      <section className="py-20 lg:py-24 bg-white border-t border-[#E2E8F0]">
        <div className="max-w-[1280px] max-w-full mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            n="1"
            label="The challenge"
            title="Natural ingredients, variable yields, thin margins"
            text="For manufacturers working with herbs, natural ingredients, foods and oils, profit depends on more than the selling price. It depends on how well raw materials turn into saleable output, and on knowing what each product really costs to make."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {challenges.map((c) => (
              <div key={c.title} className={`rounded-[20px] bg-[#F8FAFC] border border-gray-100 p-7 ${c.wide ? "md:col-span-2 lg:col-span-1 lg:row-span-2 lg:flex lg:flex-col lg:justify-center lg:bg-gradient-to-br lg:from-[#EFF6FF] lg:to-[#F0FDF4]" : ""}`}>
                {c.wide && <div className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0EA5E9]">The core question</div>}
                <h3 className={`font-bold text-[#0F172A] mb-2 ${c.wide ? "text-2xl" : "text-lg"}`}>{c.title}</h3>
                <p className={`text-[#64748B] leading-relaxed ${c.wide ? "text-[16.5px]" : "text-[15px]"}`}>{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Photo band: from botanicals to finished goods ───────── */}
      <section className="bg-white pb-20 lg:pb-24">
        <div className="max-w-[1280px] max-w-full mx-auto grid grid-cols-1 gap-4 px-4 sm:px-6 md:grid-cols-[1.5fr_1fr] lg:px-8">
          <figure className="relative min-h-[300px] overflow-hidden rounded-[24px] md:row-span-2 md:min-h-[480px]">
            <Photo
              id="1551884170-09fb70a3a2ed"
              alt="Production staff in hairnets and gloves working in a clean manufacturing room"
              className="absolute inset-0 h-full w-full object-cover"
              sizes="(min-width: 768px) 60vw, 100vw"
            />
            <figcaption className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/95 px-5 py-4 text-[14px] leading-snug text-[#334155] shadow-lg sm:right-auto sm:max-w-sm">
              <span className="font-bold text-[#003D82]">Batch production.</span> Every batch records what went in, what came out and what was lost.
            </figcaption>
          </figure>
          <div className="grid grid-cols-2 gap-4 md:contents">
            <figure className="relative min-h-[180px] overflow-hidden rounded-[24px] md:min-h-0">
              <Photo
                id="1545840716-c82e9eec6930"
                alt="Glass jars of dried botanicals and herbal ingredients on shelves"
                className="absolute inset-0 h-full w-full object-cover"
                sizes="(min-width: 768px) 40vw, 50vw"
              />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[12px] font-semibold text-[#003D82] shadow">Raw botanicals</figcaption>
            </figure>
            <figure className="relative min-h-[180px] overflow-hidden rounded-[24px] md:min-h-0">
              <Photo
                id="1608571702419-f1267e9a18fb"
                alt="Amber glass bottle of natural oil held in hand"
                className="absolute inset-0 h-full w-full object-cover"
                sizes="(min-width: 768px) 40vw, 50vw"
              />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[12px] font-semibold text-[#003D82] shadow">Natural oils</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ───────── Transformation flow ───────── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] to-[#EFF6FF] py-20 lg:py-24 border-t border-[#E2E8F0]">
        <div className="max-w-[1280px] max-w-full mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            n="2"
            label="The transformation"
            title="From raw herb to product profit, in one connected flow"
            text="Every step updates the next: what goes into a batch, what comes out, what was lost, what it cost and what each product really earns."
          />
          <IndustryFlow steps={transformation} />
        </div>
      </section>

      {/* ───────── Batch yield ───────── */}
      <section className="py-20 lg:py-24 bg-white border-t border-[#E2E8F0]">
        <div className="max-w-[1280px] max-w-full mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            n="3"
            label="Yield and losses"
            title="Every batch tells you what it yielded and what it lost"
            text="Planned versus actual consumption and output, with scrap and wastage recorded at the source. Variances stand out batch by batch instead of hiding in month-end totals."
          />
          <BatchYieldExplorer />
        </div>
      </section>

      {/* ───────── What we built ───────── */}
      <section className="py-20 lg:py-24 bg-[#F8FAFC] border-t border-[#E2E8F0]">
        <div className="max-w-[1280px] max-w-full mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            n="4"
            label="What we built"
            title="Five building blocks, one integrated Odoo"
            text="Manufacturing, Inventory and Accounting were implemented together so operational activity and financial results come from the same transactions."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {approach.map(({ icon, app, title, points }, i) => (
              <div
                key={title}
                className={`bg-white rounded-[24px] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 hover:-translate-y-0.5 transition-transform duration-300 ${
                  i < 3 ? "lg:col-span-2" : i === 3 ? "lg:col-span-3" : "md:col-span-2 lg:col-span-3"
                }`}
              >
                <div className="flex items-center gap-4 mb-5">
                  <span className="w-14 h-14 rounded-2xl bg-[#F8FAFC] border border-gray-100 flex items-center justify-center shrink-0">
                    <Image src={icon} alt="" width={50} height={50} className="w-9 h-9" />
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-[#003D82] leading-tight">{title}</h3>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">Odoo {app}</span>
                  </div>
                </div>
                <ul className="space-y-3">
                  {points.map((p) => (
                    <li key={p} className="flex gap-2.5 text-[15px] text-[#475569] leading-snug">
                      <Tick tone="green" className="mt-1" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Costing & profitability ───────── */}
      <section className="py-20 lg:py-24 bg-white border-t border-[#E2E8F0]">
        <div className="max-w-[1280px] max-w-full mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            n="5"
            label="Costing and profitability"
            title="Know what each product really costs, and what it earns"
            text="Standard-versus-actual costing shows where manufacturing costs drift and why. Product-wise profitability turns that into pricing and product decisions."
          />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <CostingExplorer />
            <ProfitabilityRanking />
          </div>
        </div>
      </section>

      {/* ───────── Target performance model ───────── */}
      <section className="py-20 lg:py-24 bg-[#F8FAFC] border-t border-[#E2E8F0]">
        <div className="max-w-[1280px] max-w-full mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            n="6"
            label="Performance model"
            title="Driving manufacturing efficiency and profitability"
            text="The visibility built into Odoo supports a clear improvement path. These are the target positions the business can work toward with batch yield, loss and cost data in hand."
          />
          <TargetHeadlines />
          <div className="mt-6 hidden md:block">
            <TargetModel />
          </div>
          <p className="mt-4 text-sm text-[#64748B]">Target scenario for illustration, not measured client results.</p>
        </div>
      </section>

      {/* ───────── Business value ───────── */}
      <section className="py-20 lg:py-24 bg-white border-t border-[#E2E8F0]">
        <div className="max-w-[1280px] max-w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 grid grid-cols-1 gap-x-16 gap-y-4 lg:grid-cols-2 lg:items-end">
            <div>
              <SectionLabel n="7">The result</SectionLabel>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#003D82] leading-tight">More than an ERP: a clearer view of the business</h2>
            </div>
            <p className="text-lg text-[#64748B] leading-relaxed">
              By connecting manufacturing, inventory and accounting in Odoo, the business now monitors production performance and
              understands its financial impact in one place, a foundation for better planning, cost control and continuous improvement.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {value.map((o, i) => (
              <div key={o.title} className={`rounded-[16px] bg-[#F8FAFC] border border-gray-100 p-5 ${i === value.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""}`}>
                <Tick tone="navy" />
                <div className="mt-3 text-[15.5px] font-bold text-[#0F172A]">{o.title}</div>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#64748B]">{o.text}</p>
              </div>
            ))}
          </div>

          <figure className="relative mt-10 min-h-[260px] overflow-hidden rounded-[24px]">
            <Photo
              id="1509156396595-449e10c5cd3e"
              alt="Bundles of herbs hanging on a rack to dry"
              className="absolute inset-0 h-full w-full object-cover"
              sizes="(min-width: 1280px) 1216px, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/10" aria-hidden="true" />
            <figcaption className="relative max-w-xl p-8 sm:p-10">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#16A34A]">Looking ahead</div>
              <p className="mt-2 text-xl font-bold leading-snug text-[#0F172A] sm:text-2xl">
                With natural ingredients, yield and material utilisation shape the economics of every product.
              </p>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#475569]">
                Connected Odoo processes give the business a foundation for better production planning, cost management and continuous improvement.
              </p>
            </figcaption>
          </figure>

          <div className="mt-14 flex flex-col sm:flex-row gap-4">
            <Link
              href="/industries/manufacturing"
              className="inline-flex items-center justify-center gap-2 rounded-sm border-2 border-[#CBD5E1] bg-white px-7 py-3.5 font-medium text-[#0F172A] hover:border-[#94A3B8] transition-colors"
            >
              Explore our manufacturing ERP expertise <ArrowRight size={18} />
            </Link>
            <Link
              href="/odoo-implementation"
              className="inline-flex items-center justify-center gap-2 rounded-sm border-2 border-[#CBD5E1] bg-white px-7 py-3.5 font-medium text-[#0F172A] hover:border-[#94A3B8] transition-colors"
            >
              Odoo implementation services <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <CTA
        heading="Ready to See Your Real Yield and Margins?"
        description="Talk to ERP Titans about connecting manufacturing, inventory and accounting in Odoo, so every batch shows what it produced, what it lost and what it earned."
      />
    </div>
  );
}
