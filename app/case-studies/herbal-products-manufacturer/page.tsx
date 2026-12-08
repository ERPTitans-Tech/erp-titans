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
    openGraph: {
      title: TITLE,
      description: DESCRIPTION,
      type: "article",
      images: [{ url: "/social/herbal-manufacturer?size=wide", width: 1200, height: 630, alt: "From raw herb to product profit: ERP Titans Odoo case study" }],
    },
    twitter: { card: "summary_large_image", images: ["/social/herbal-manufacturer?size=wide"] },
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

const questions = [
  "How much finished product did that batch actually give us?",
  "Where did the rest of the material go: milling, pressing, spillage or drying?",
  "Is this product costing us what we think it does?",
  "Which products really make us money, and which only look busy?",
];

// Problem → what we did in Odoo → what changed. Grounded in the engagement scope.
const story = [
  {
    area: "Raw materials and production",
    before: "Material availability, stock and manufacturing needs were managed separately, so production could not always rely on what was on hand.",
    did: "We implemented Odoo Manufacturing and Inventory together, so every batch draws its ingredients from live stock and finished output lands straight back in it.",
    after: "Planners see raw material positions against what production needs, and finished goods stock reflects what was actually made.",
    app: "mrp",
  },
  {
    area: "Batch yield",
    before: "Output was known in total, but not how each batch converted its herbs and oils into saleable product.",
    did: "We set up batch-level tracking of material consumed and output produced, with planned quantities alongside actuals.",
    after: "Every batch now shows its own yield, and batches that drift from plan stand out for review.",
    app: "mrp",
  },
  {
    area: "Losses and wastage",
    before: "Losses were absorbed into overall numbers, so nobody could say where material was being lost or why.",
    did: "We made scrap and wastage part of the production record, captured where it happens and compared against plan.",
    after: "Variances are visible batch by batch, with a reason attached, so the team knows where to act first.",
    app: "quality_control",
  },
  {
    area: "Product costing",
    before: "Standard costs were used for decisions without a clear comparison to what products actually cost to make.",
    did: "We configured Odoo costing so material and manufacturing cost components roll into each product, standard versus actual.",
    after: "Management can see where actual cost differs from standard, and what is driving the difference.",
    app: "accountant",
  },
  {
    area: "Profitability and pricing",
    before: "Pricing and margin decisions relied on incomplete product-level information.",
    did: "We connected Odoo Accounting to manufacturing and inventory, and set up product-wise profitability analysis.",
    after: "Leadership reviews margin product by product and prices with the real cost in view.",
    app: "accountant",
  },
];

const transformation: FlowStep[] = [
  {
    title: "Raw material consumption",
    app: "stock",
    appName: "Inventory",
    text: "Batch B-2041 of a herbal tea blend is scheduled. Its dried botanicals are issued from stock against the recipe, and every kilogram is recorded against the batch.",
    record: { ref: "WH/RM/00318", status: "Issued", tone: "sky", rows: [["Material", "Dried botanical, milled"], ["Issued to", "Batch B-2041"], ["Quantity", "500 kg"]] },
  },
  {
    title: "Batch production",
    app: "mrp",
    appName: "Manufacturing",
    text: "The batch runs as a manufacturing order. The plan says 500 kg in should give 400 kg of finished blend.",
    record: { ref: "MO/B-2041", status: "In progress", tone: "amber", rows: [["Product", "Herbal tea blend"], ["Planned output", "400 kg"], ["Operations", "Mill · Blend · Pack"]] },
  },
  {
    title: "Yield and losses",
    app: "quality_control",
    appName: "Manufacturing",
    text: "The team records 388 kg out and 62 kg of fines lost in milling. Odoo shows the batch 2.4 points under plan, and why.",
    record: { ref: "Batch B-2041", status: "Reviewed", tone: "green", rows: [["Actual output", "388 kg"], ["Scrap recorded", "62 kg"], ["Yield vs plan", "−2.4 pts"]] },
  },
  {
    title: "Finished goods",
    app: "stock",
    appName: "Inventory",
    text: "The 388 kg moves into finished goods, so stock and inventory value reflect what was really made, not what was planned.",
    record: { ref: "WH/FG/00412", status: "In stock", tone: "green", rows: [["Product", "Herbal tea blend"], ["Received", "388 kg"], ["Location", "Finished goods"]] },
  },
  {
    title: "Manufacturing costs",
    app: "accountant",
    appName: "Accounting",
    text: "Material, labour and overhead roll into the batch’s actual cost. The extra loss shows up as cost above standard.",
    record: { ref: "Cost analysis", status: "Posted", tone: "green", rows: [["Standard cost", "$9.40 / unit"], ["Actual cost", "$10.20 / unit"], ["Main driver", "Losses above plan"]] },
  },
  {
    title: "Product profitability",
    app: "accountant",
    appName: "Accounting",
    text: "Finance sees the blend’s real margin at today’s price, and whether to fix the milling loss, the price, or both.",
    record: { ref: "Profitability", status: "Ready", tone: "green", rows: [["Selling price", "$14.00"], ["Actual margin", "27.1%"], ["Action", "Review pricing"]] },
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
      <section className="relative pt-32 lg:pt-36 pb-12 lg:pb-14 bg-[#F8FAFC] overflow-hidden">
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
                A Mountain West manufacturer of herbal products, herbal foods and natural oils knew its products inside out, but not
                what each batch really yielded or what each product really cost. We connected their production, inventory and
                accounting in Odoo so those answers are always at hand.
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

      {/* ───────── 1. Before ───────── */}
      <section className="py-14 lg:py-16 bg-white border-t border-[#E2E8F0]">
        <div className="max-w-[1280px] max-w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
            <div>
              <SectionLabel n="1">Before ERP Titans</SectionLabel>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#003D82] leading-tight">
                Good products, but the numbers behind them were hard to see
              </h2>
              <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-[#475569]">
                <p>
                  Our client makes herbal products, herbal foods and natural oils. Natural ingredients never behave exactly the same
                  twice: one lot of herbs mills differently from the next, oils press out at different rates, and moisture comes and goes in drying.
                </p>
                <p>
                  Production, inventory and finance each held part of the picture, but they weren&apos;t connected. The team could see how much
                  they made overall, but not how each batch performed, where material was being lost, or what each product really cost to make.
                  That made pricing and margin decisions harder than they should have been.
                </p>
              </div>
            </div>

            <div className="flex flex-col rounded-[24px] bg-gradient-to-br from-[#EFF6FF] to-[#F0FDF4] p-6 ring-1 ring-[#003D82]/10 sm:p-7">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0EA5E9]">Questions that took too long to answer</div>
              <ul className="mt-4 flex flex-1 flex-col justify-between gap-3">
                {questions.map((q) => (
                  <li key={q} className="rounded-2xl bg-white px-5 py-4 text-[16px] font-semibold leading-snug text-[#0F172A] ring-1 ring-[#E2E8F0]">
                    &ldquo;{q}&rdquo;
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Photo band ───────── */}
      <section className="bg-white pb-14 lg:pb-16">
        <div className="max-w-[1280px] max-w-full mx-auto grid grid-cols-1 gap-4 px-4 sm:px-6 md:grid-cols-[1.5fr_1fr] lg:px-8">
          <figure className="relative min-h-[260px] overflow-hidden rounded-[24px] md:row-span-2 md:min-h-[420px]">
            <Photo
              id="1551884170-09fb70a3a2ed"
              alt="Production staff in hairnets and gloves working in a clean manufacturing room"
              className="absolute inset-0 h-full w-full object-cover"
              sizes="(min-width: 768px) 60vw, 100vw"
            />
            <figcaption className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/95 px-5 py-4 text-[14px] leading-snug text-[#334155] shadow-lg sm:right-auto sm:max-w-sm">
              <span className="font-bold text-[#003D82]">Batch production.</span> The work was skilled and careful. What was missing was visibility.
            </figcaption>
          </figure>
          <div className="grid grid-cols-2 gap-4 md:contents">
            <figure className="relative min-h-[160px] overflow-hidden rounded-[24px] md:min-h-0">
              <Photo id="1545840716-c82e9eec6930" alt="Glass jars of dried botanicals and herbal ingredients on shelves" className="absolute inset-0 h-full w-full object-cover" sizes="(min-width: 768px) 40vw, 50vw" />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[12px] font-semibold text-[#003D82] shadow">Raw botanicals</figcaption>
            </figure>
            <figure className="relative min-h-[160px] overflow-hidden rounded-[24px] md:min-h-0">
              <Photo id="1608571702419-f1267e9a18fb" alt="Amber glass bottle of natural oil held in hand" className="absolute inset-0 h-full w-full object-cover" sizes="(min-width: 768px) 40vw, 50vw" />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[12px] font-semibold text-[#003D82] shadow">Natural oils</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ───────── 2. What we did ───────── */}
      <section className="py-14 lg:py-16 bg-[#F8FAFC] border-t border-[#E2E8F0]">
        <div className="max-w-[1280px] max-w-full mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            n="2"
            label="What we did"
            title="Five problems, five fixes, one connected Odoo"
            text="We implemented Odoo Manufacturing, Inventory and Accounting together and worked through each problem in turn. Here is what we found, what we changed and what it means for the team today."
            className="mb-8!"
          />

          <div className="hidden grid-cols-[180px_1fr_1fr_1fr] gap-6 px-6 pb-3 text-[11px] font-bold uppercase tracking-[0.14em] lg:grid">
            <span className="text-[#94A3B8]">Area</span>
            <span className="text-[#DC2626]">Before</span>
            <span className="text-[#003D82]">What we did in Odoo</span>
            <span className="text-[#16A34A]">What changed</span>
          </div>
          <div className="space-y-3">
            {story.map((r) => (
              <div key={r.area} className="grid grid-cols-1 gap-4 rounded-[20px] bg-white p-5 ring-1 ring-[#E2E8F0] sm:p-6 lg:grid-cols-[180px_1fr_1fr_1fr] lg:gap-6">
                <div className="flex items-center gap-3 lg:items-start">
                  <Image src={`/odoo-icons/svg/${r.app}.svg`} alt="" width={50} height={50} className="h-8 w-8 shrink-0" />
                  <span className="text-[16px] font-extrabold leading-tight text-[#0F172A]">{r.area}</span>
                </div>
                <div>
                  <div className="mb-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#DC2626] lg:hidden">Before</div>
                  <p className="text-[15px] leading-relaxed text-[#64748B]">{r.before}</p>
                </div>
                <div>
                  <div className="mb-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#003D82] lg:hidden">What we did</div>
                  <p className="text-[15px] leading-relaxed text-[#334155]">{r.did}</p>
                </div>
                <div className="rounded-xl bg-[#F0FDF4] p-4 ring-1 ring-green-200">
                  <div className="mb-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#16A34A] lg:hidden">What changed</div>
                  <p className="text-[15px] font-medium leading-relaxed text-[#14532D]">{r.after}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── 3. Follow one batch ───────── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white to-[#EFF6FF] py-14 lg:py-16 border-t border-[#E2E8F0]">
        <div className="max-w-[1280px] max-w-full mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            n="3"
            label="Follow one batch"
            title="One batch of herbal tea blend, from shelf to margin"
            text="This is how a single batch now moves through Odoo, and how a loss on the milling line becomes a clear pricing conversation instead of a month-end mystery."
            className="mb-8!"
          />
          <IndustryFlow steps={transformation} />
        </div>
      </section>

      {/* ───────── 4. What the team sees now ───────── */}
      <section className="py-14 lg:py-16 bg-white border-t border-[#E2E8F0]">
        <div className="max-w-[1280px] max-w-full mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            n="4"
            label="After ERP Titans"
            title="What production and finance see now"
            text="The same transactions feed both sides of the business. The production manager reviews batches; finance reviews cost and margin. Both are looking at the same numbers."
            className="mb-8!"
          />
          <div className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#64748B]">The production manager&apos;s view</div>
          <BatchYieldExplorer />
          <div className="mb-3 mt-8 text-[11px] font-bold uppercase tracking-[0.14em] text-[#64748B]">The finance view</div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <CostingExplorer />
            <ProfitabilityRanking />
          </div>
        </div>
      </section>

      {/* ───────── 5. Where it leads ───────── */}
      <section className="py-14 lg:py-16 bg-[#F8FAFC] border-t border-[#E2E8F0]">
        <div className="max-w-[1280px] max-w-full mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            n="5"
            label="Where it leads"
            title="With yield, loss and cost in view, here is the target"
            text="Visibility is the first step. These are the targets the business can now work toward, measured batch by batch in the same system."
            className="mb-8!"
          />
          <TargetHeadlines />
          <div className="mt-6 hidden md:block">
            <TargetModel />
          </div>
          <p className="mt-4 text-sm text-[#64748B]">Target scenario for illustration, not measured client results.</p>
        </div>
      </section>

      {/* ───────── Business value ───────── */}
      <section className="py-14 lg:py-16 bg-white border-t border-[#E2E8F0]">
        <div className="max-w-[1280px] max-w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 grid grid-cols-1 gap-x-16 gap-y-4 lg:grid-cols-2 lg:items-end">
            <div>
              <SectionLabel n="6">The result</SectionLabel>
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

          <figure className="relative mt-8 min-h-[240px] overflow-hidden rounded-[24px]">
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

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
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
