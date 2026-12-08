import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight, ChevronRight, Clock } from "lucide-react";
import CTA from "@/components/home/CTA";
import Tick from "@/components/ui/Tick";
import FaqSplit from "@/components/ui/FaqSplit";
import JsonLd from "@/components/seo/JsonLd";
import { insights } from "@/lib/insights";
import { alternatesFor, getSite } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return insights.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = insights.find((i) => i.slug === slug);
  if (!a) return {};
  return {
    title: a.seoTitle,
    description: a.description,
    keywords: a.keywords,
    alternates: alternatesFor(`/insights/${a.slug}`),
    openGraph: { title: a.title, description: a.description, type: "article", publishedTime: a.published },
  };
}

const fmtDate = (d: string) =>
  new Date(`${d}T12:00:00`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

export default async function InsightPage({ params }: Props) {
  const { slug } = await params;
  const a = insights.find((i) => i.slug === slug);
  if (!a) notFound();
  const { base } = await getSite();
  const url = `${base}/insights/${a.slug}`;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: a.title,
      description: a.description,
      datePublished: a.published,
      dateModified: a.published,
      keywords: a.keywords.join(", "),
      author: { "@type": "Organization", name: "ERP Titans Inc", url: base },
      publisher: { "@type": "Organization", name: "ERP Titans Inc", logo: { "@type": "ImageObject", url: `${base}/logo.png` } },
      mainEntityOfPage: url,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: a.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: base },
        { "@type": "ListItem", position: 2, name: "Insights", item: `${base}/insights` },
        { "@type": "ListItem", position: 3, name: a.title, item: url },
      ],
    },
  ];

  const others = insights.filter((i) => i.slug !== a.slug);

  return (
    <div className="flex flex-col min-h-screen">
      <JsonLd data={schema} />

      {/* Header */}
      <section className="relative overflow-hidden bg-[#F8FAFC] pt-32 pb-12 lg:pt-36 lg:pb-14">
        <div className="pointer-events-none absolute -top-[20%] -left-[10%] h-[50%] w-[50%] rounded-full bg-sky-100/50 blur-[120px]" />
        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-7 flex items-center gap-1.5 text-sm font-medium text-[#64748B]">
            <Link href="/insights" className="hover:text-[#003D82]">Insights</Link>
            <ChevronRight size={14} />
            <span className="text-[#0F172A]">{a.category}</span>
          </nav>
          <div className="grid grid-cols-1 gap-x-16 gap-y-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <h1 className="text-[34px] font-extrabold leading-[1.1] tracking-tight text-[#003D82] md:text-[46px]">{a.title}</h1>
            <div>
              <p className="text-lg leading-relaxed text-[#475569]">{a.intro}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-[#64748B]">
                <span>ERP Titans</span>
                <span aria-hidden="true">·</span>
                <time dateTime={a.published}>{fmtDate(a.published)}</time>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1"><Clock size={14} /> {a.readMins} min read</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="border-t border-[#E2E8F0] bg-white py-12 lg:py-14">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_360px] lg:gap-14 lg:px-8">
          <article className="min-w-0">
            {a.sections.map((s) => (
              <div key={s.h} className="mb-10 last:mb-0">
                <h2 className="mb-4 text-2xl font-extrabold leading-tight text-[#003D82] md:text-[28px]">{s.h}</h2>
                {s.p?.map((t) => (
                  <p key={t.slice(0, 30)} className="mb-4 text-[17px] leading-[1.75] text-[#334155]">{t}</p>
                ))}
                {s.list && (
                  <ul className="mb-4 space-y-3">
                    {s.list.map((li) => (
                      <li key={li.slice(0, 30)} className="flex gap-3 text-[17px] leading-[1.65] text-[#334155]">
                        <Tick tone="green" className="mt-1.5" />
                        <span>{li}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {s.after?.map((t) => (
                  <p key={t.slice(0, 30)} className="mb-4 text-[17px] leading-[1.75] text-[#334155]">{t}</p>
                ))}
              </div>
            ))}
          </article>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[20px] bg-gradient-to-br from-[#EFF6FF] to-[#F0FDF4] p-6 ring-1 ring-[#003D82]/10">
              <div className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0EA5E9]">Key takeaways</div>
              <ul className="space-y-2.5">
                {a.takeaways.map((t) => (
                  <li key={t} className="flex gap-2.5 text-[15px] font-medium leading-snug text-[#0F172A]">
                    <Tick tone="navy" className="mt-0.5" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[20px] bg-white p-6 ring-1 ring-[#E2E8F0]">
              <div className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#64748B]">Related</div>
              <ul className="space-y-2">
                {a.related.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className="group inline-flex items-start gap-1.5 text-[15px] font-semibold text-[#003D82] hover:underline">
                      {r.label} <ArrowRight size={15} className="mt-1 shrink-0 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/contact"
              className="flex items-center justify-center gap-2 rounded-full bg-[#003D82] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#002B5C]"
            >
              Talk to an Odoo expert <ArrowRight size={16} />
            </Link>
          </aside>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-12 lg:py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <FaqSplit title="Frequently asked questions" intro="Quick answers to what people ask us most on this topic." faqs={a.faqs} />
        </div>
      </section>

      {/* More guides */}
      <section className="border-t border-[#E2E8F0] bg-white py-12">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <h2 className="mb-5 text-lg font-bold text-[#0F172A]">More Odoo guides</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/insights/${o.slug}`} className="group rounded-[20px] bg-[#F8FAFC] p-5 ring-1 ring-[#E2E8F0] transition-shadow hover:shadow-md">
                <div className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0EA5E9]">{o.category}</div>
                <div className="text-[16px] font-bold leading-snug text-[#0F172A] group-hover:text-[#003D82]">{o.title}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </div>
  );
}
