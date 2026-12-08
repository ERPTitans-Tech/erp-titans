import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Clock } from "lucide-react";
import CTA from "@/components/home/CTA";
import { insights } from "@/lib/insights";
import { alternatesFor } from "@/lib/site";

export const metadata: Metadata = {
  title: "Odoo Insights: Implementation, Migration & Recovery Guides",
  description:
    "Practical Odoo guides from ERP Titans: how Odoo implementation works, QuickBooks to Odoo migration, recovering a failed Odoo project and Odoo for manufacturing.",
  alternates: alternatesFor("/insights"),
};

export default function InsightsPage() {
  const [lead, ...rest] = insights;
  return (
    <div className="flex flex-col min-h-screen">
      <section className="relative overflow-hidden bg-[#F8FAFC] pt-32 pb-12 lg:pt-36 lg:pb-14">
        <div className="pointer-events-none absolute -top-[20%] -left-[10%] h-[50%] w-[50%] rounded-full bg-sky-100/50 blur-[120px]" />
        <div className="relative mx-auto grid max-w-[1280px] grid-cols-1 gap-x-16 gap-y-5 px-4 sm:px-6 lg:grid-cols-2 lg:items-end lg:px-8">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.15em] text-[#16A34A]">Insights</p>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-[#003D82] md:text-5xl">Odoo guides from people who implement it</h1>
          </div>
          <p className="text-lg leading-relaxed text-[#475569]">
            Straight answers to what businesses ask before, during and after an Odoo project: how implementation works, how to migrate, how to
            recover a project that stalled and how Odoo fits manufacturing.
          </p>
        </div>
      </section>

      <section className="border-t border-[#E2E8F0] bg-white py-12 lg:py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <Link href={`/insights/${lead.slug}`} className="group mb-6 grid grid-cols-1 gap-6 rounded-[24px] bg-gradient-to-br from-[#EFF6FF] to-[#F0FDF4] p-7 ring-1 ring-[#003D82]/10 transition-shadow hover:shadow-lg sm:p-9 lg:grid-cols-[1.3fr_1fr] lg:items-center">
            <div>
              <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0EA5E9]">{lead.category} · Featured guide</div>
              <h2 className="text-2xl font-extrabold leading-tight text-[#003D82] md:text-3xl">{lead.title}</h2>
            </div>
            <div>
              <p className="text-[16px] leading-relaxed text-[#475569]">{lead.description}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#003D82]">
                Read the guide <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {rest.map((i) => (
              <Link key={i.slug} href={`/insights/${i.slug}`} className="group flex flex-col rounded-[24px] bg-white p-7 ring-1 ring-[#E2E8F0] transition-shadow hover:shadow-lg">
                <div className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0EA5E9]">{i.category}</div>
                <h2 className="text-xl font-bold leading-snug text-[#0F172A] group-hover:text-[#003D82]">{i.title}</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[#64748B]">{i.description}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#64748B] md:mt-auto md:pt-5">
                  <Clock size={14} /> {i.readMins} min read
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </div>
  );
}
