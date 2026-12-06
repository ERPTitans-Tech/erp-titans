"use client";

// Interactive visuals for the herbal products manufacturer case study, drawn in the same
// visual language as the cannabis case study. Every figure here is SAMPLE DATA used to
// illustrate how the system works; it is noted once on the page.

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { m, AnimatePresence, useInView } from "framer-motion";
import { useCycle } from "@/lib/hooks/useCycle";
import CycleControls from "@/components/ui/CycleControls";

const NAVY = "#003D82";
const SKY = "#0EA5E9";
const GREEN = "#16A34A";
const AMBER = "#D97706";
const RED = "#DC2626";

function Eyebrow({ children, color = NAVY }: { children: string; color?: string }) {
  return (
    <div className="text-[11px] font-bold uppercase tracking-[0.14em]" style={{ color }}>
      {children}
    </div>
  );
}

/* ───────────────────────── Batch yield explorer ───────────────────────── */

const batches = [
  { id: "B-2041", product: "Herbal tea blend", input: 500, planned: 400, actual: 388, scrap: 62, reason: "Fines from milling" },
  { id: "B-2042", product: "Infused botanical oil", input: 320, planned: 240, actual: 211, scrap: 79, reason: "Press residue above plan" },
  { id: "B-2043", product: "Herbal food mix", input: 450, planned: 360, actual: 362, scrap: 54, reason: "Within tolerance" },
  { id: "B-2044", product: "Herbal capsules", input: 280, planned: 224, actual: 205, scrap: 49, reason: "Moisture loss in drying" },
];

export function BatchYieldExplorer() {
  const c = useCycle(batches.length, 5200);
  const b = batches[c.active];
  const plannedYield = (b.planned / b.input) * 100;
  const actualYield = (b.actual / b.input) * 100;
  const variance = actualYield - plannedYield;
  const lossPct = (b.scrap / b.input) * 100;
  const ok = variance >= -1;

  const bars = [
    { label: "Raw material issued", value: b.input, color: NAVY },
    { label: "Planned output", value: b.planned, color: SKY },
    { label: "Actual output", value: b.actual, color: ok ? GREEN : AMBER },
    { label: "Scrap & wastage recorded", value: b.scrap, color: RED },
  ];

  return (
    <div ref={c.ref} {...c.hoverProps} className="overflow-hidden rounded-[28px] bg-white shadow-[0_20px_50px_rgba(0,61,130,0.10)] ring-1 ring-[#E2E8F0]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white ring-1 ring-[#E2E8F0]">
            <Image src="/odoo-icons/svg/mrp.svg" alt="" width={50} height={50} className="h-6 w-6" />
          </span>
          <div>
            <Eyebrow>Batch yield review</Eyebrow>
            <div className="font-bold text-[#0F172A]">Manufacturing order by batch</div>
          </div>
        </div>
        <CycleControls playing={c.playing} onToggle={c.toggle} onPrev={c.prev} onNext={c.next} label="batch yield review" />
      </div>

      <div className="flex gap-2 overflow-x-auto border-b border-[#F1F5F9] px-5 py-3 sm:px-6" role="tablist" aria-label="Batches">
        {batches.map((x, i) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            aria-selected={i === c.active}
            onClick={() => c.go(i)}
            className={`relative shrink-0 overflow-hidden rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
              i === c.active ? "bg-[#003D82] text-white" : "bg-[#F1F5F9] text-[#64748B] hover:text-[#0F172A]"
            }`}
          >
            {x.id}
            {i === c.active && c.running && (
              <m.span
                key={c.cycleKey}
                className="absolute bottom-0 left-0 h-[2px] bg-[#7DD3FC]"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 5.2, ease: "linear" }}
              />
            )}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 p-5 sm:p-6 lg:grid-cols-[1.25fr_1fr] lg:gap-8">
        <div>
          <div className="mb-4 flex items-baseline justify-between gap-3">
            <span className="text-[15px] font-bold text-[#0F172A]">{b.product}</span>
            <span className="text-[12px] font-medium text-[#94A3B8]">kg</span>
          </div>
          <div className="space-y-3.5">
            {bars.map((bar) => (
              <div key={bar.label}>
                <div className="mb-1 flex justify-between text-[13px]">
                  <span className="font-medium text-[#475569]">{bar.label}</span>
                  <span className="font-bold text-[#0F172A]">{bar.value}</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-[#F1F5F9]">
                  <m.div
                    className="h-full rounded-full"
                    style={{ background: bar.color }}
                    initial={false}
                    animate={{ width: `${(bar.value / b.input) * 100}%` }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {[
            { k: "Planned yield", v: `${plannedYield.toFixed(1)}%`, tone: "text-[#0F172A]" },
            { k: "Actual yield", v: `${actualYield.toFixed(1)}%`, tone: ok ? "text-[#16A34A]" : "text-[#D97706]" },
            { k: "Yield variance", v: `${variance >= 0 ? "+" : ""}${variance.toFixed(1)} pts`, tone: ok ? "text-[#16A34A]" : "text-[#D97706]" },
            { k: "Loss rate", v: `${lossPct.toFixed(1)}%`, tone: "text-[#DC2626]" },
          ].map((t) => (
            <div key={t.k} className="rounded-2xl bg-[#F8FAFC] p-4 ring-1 ring-[#E2E8F0]">
              <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#64748B]">{t.k}</div>
              <AnimatePresence mode="wait">
                <m.div
                  key={`${b.id}-${t.k}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className={`mt-1 text-2xl font-extrabold ${t.tone}`}
                >
                  {t.v}
                </m.div>
              </AnimatePresence>
            </div>
          ))}
          <div className={`col-span-2 rounded-2xl px-4 py-3 text-[13.5px] font-semibold ring-1 ${ok ? "bg-[#F0FDF4] text-[#166534] ring-green-200" : "bg-[#FFFBEB] text-[#92400E] ring-amber-200"}`}>
            {ok ? "Within plan" : "Flagged for review"} · {b.reason}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── Standard vs actual cost ───────────────────────── */

const products = [
  { name: "Herbal tea blend", price: 14.0, std: { Materials: 6.1, Labour: 1.6, Overhead: 1.1, Losses: 0.6 }, act: { Materials: 6.4, Labour: 1.7, Overhead: 1.1, Losses: 1.0 } },
  { name: "Infused botanical oil", price: 22.0, std: { Materials: 10.8, Labour: 2.4, Overhead: 1.9, Losses: 0.9 }, act: { Materials: 11.6, Labour: 2.5, Overhead: 2.0, Losses: 1.9 } },
  { name: "Herbal food mix", price: 11.5, std: { Materials: 4.9, Labour: 1.3, Overhead: 0.9, Losses: 0.5 }, act: { Materials: 4.8, Labour: 1.3, Overhead: 0.9, Losses: 0.5 } },
];
const parts = [
  { k: "Materials", color: NAVY },
  { k: "Labour", color: SKY },
  { k: "Overhead", color: "#94A3B8" },
  { k: "Losses", color: RED },
] as const;

export function CostingExplorer() {
  const c = useCycle(products.length, 5200);
  const p = products[c.active];
  const total = (o: Record<string, number>) => Object.values(o).reduce((a, b) => a + b, 0);
  const tStd = total(p.std);
  const tAct = total(p.act);
  const max = Math.max(...products.map((x) => Math.max(total(x.std), total(x.act), 0))) * 1.08;
  const margin = ((p.price - tAct) / p.price) * 100;

  return (
    <div ref={c.ref} {...c.hoverProps} className="flex h-full flex-col rounded-[24px] bg-white p-6 shadow-[0_20px_50px_rgba(0,61,130,0.10)] ring-1 ring-[#E2E8F0]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Image src="/odoo-icons/svg/accountant.svg" alt="" width={50} height={50} className="h-8 w-8" />
          <div>
            <Eyebrow>Product costing</Eyebrow>
            <div className="font-bold text-[#0F172A]">Standard vs actual cost per unit</div>
          </div>
        </div>
        <CycleControls playing={c.playing} onToggle={c.toggle} onPrev={c.prev} onNext={c.next} label="costing view" />
      </div>

      <div className="mb-5 flex flex-wrap gap-1 rounded-full bg-[#F1F5F9] p-1">
        {products.map((x, i) => (
          <button
            key={x.name}
            type="button"
            onClick={() => c.go(i)}
            className={`flex-1 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${i === c.active ? "bg-[#003D82] text-white" : "text-[#64748B] hover:text-[#0F172A]"}`}
          >
            {x.name}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {[
          { label: "Standard", data: p.std, t: tStd },
          { label: "Actual", data: p.act, t: tAct },
        ].map((row) => (
          <div key={row.label}>
            <div className="mb-1.5 flex justify-between text-[13px]">
              <span className="font-semibold text-[#334155]">{row.label}</span>
              <span className="font-bold text-[#0F172A]">${row.t.toFixed(2)}</span>
            </div>
            <div className="flex h-7 overflow-hidden rounded-lg bg-[#F1F5F9]">
              {parts.map((part) => (
                <m.div
                  key={part.k}
                  title={`${part.k}: $${row.data[part.k].toFixed(2)}`}
                  style={{ background: part.color }}
                  initial={false}
                  animate={{ width: `${(row.data[part.k] / max) * 100}%` }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[12px] font-medium text-[#64748B]">
        {parts.map((part) => (
          <span key={part.k} className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm" style={{ background: part.color }} /> {part.k}
          </span>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3 border-t border-[#F1F5F9] pt-5 md:mt-auto">
        {[
          { k: "Cost variance", v: `${tAct - tStd >= 0 ? "+" : "−"}$${Math.abs(tAct - tStd).toFixed(2)}`, tone: tAct - tStd > 0.2 ? "text-[#D97706]" : "text-[#16A34A]" },
          { k: "Selling price", v: `$${p.price.toFixed(2)}`, tone: "text-[#0F172A]" },
          { k: "Actual margin", v: `${margin.toFixed(1)}%`, tone: "text-[#003D82]" },
        ].map((t) => (
          <div key={t.k}>
            <div className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#64748B]">{t.k}</div>
            <AnimatePresence mode="wait">
              <m.div key={`${p.name}-${t.k}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className={`mt-0.5 text-xl font-extrabold ${t.tone}`}>
                {t.v}
              </m.div>
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────── Product profitability ranking ───────────────────────── */

export function ProfitabilityRanking() {
  const views = ["Margin %", "Loss share"] as const;
  const c = useCycle(views.length, 4600);
  const view = views[c.active];
  const rows = products
    .map((p) => {
      const act = Object.values(p.act).reduce((a, b) => a + b, 0);
      return { name: p.name, margin: ((p.price - act) / p.price) * 100, loss: (p.act.Losses / act) * 100 };
    })
    .sort((a, b) => (view === "Margin %" ? b.margin - a.margin : b.loss - a.loss));
  const max = view === "Margin %" ? 70 : 20;

  return (
    <div ref={c.ref} {...c.hoverProps} className="flex h-full flex-col rounded-[24px] bg-white p-6 shadow-[0_20px_50px_rgba(0,61,130,0.10)] ring-1 ring-[#E2E8F0]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Image src="/odoo-icons/svg/stock.svg" alt="" width={50} height={50} className="h-8 w-8" />
          <div>
            <Eyebrow>Product-wise profitability</Eyebrow>
            <div className="font-bold text-[#0F172A]">Where the margin really is</div>
          </div>
        </div>
        <CycleControls playing={c.playing} onToggle={c.toggle} onPrev={c.prev} onNext={c.next} label="profitability ranking" />
      </div>
      <div className="mb-5 inline-flex self-start rounded-full bg-[#F1F5F9] p-1">
        {views.map((v, i) => (
          <button
            key={v}
            type="button"
            onClick={() => c.go(i)}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${view === v ? "bg-[#003D82] text-white" : "text-[#64748B] hover:text-[#0F172A]"}`}
          >
            {v === "Margin %" ? "Gross margin" : "Losses in cost"}
          </button>
        ))}
      </div>
      <ul className="space-y-4">
        {rows.map((r) => {
          const val = view === "Margin %" ? r.margin : r.loss;
          return (
            <m.li key={r.name} layout transition={{ duration: 0.45 }}>
              <div className="mb-1.5 flex justify-between text-[13.5px]">
                <span className="font-semibold text-[#334155]">{r.name}</span>
                <span className="font-bold text-[#0F172A]">{val.toFixed(1)}%</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-[#F1F5F9]">
                <m.div
                  className="h-full rounded-full"
                  style={{ background: view === "Margin %" ? GREEN : RED }}
                  initial={false}
                  animate={{ width: `${Math.min(100, (val / max) * 100)}%` }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                />
              </div>
            </m.li>
          );
        })}
      </ul>
      <p className="mt-5 border-t border-[#F1F5F9] pt-4 text-[13.5px] leading-relaxed text-[#64748B] md:mt-auto">
        {view === "Margin %"
          ? "Ranking products by actual margin shows which lines carry the business and which need a price review."
          : "The share of cost lost to scrap and wastage shows where yield work pays back fastest."}
      </p>
    </div>
  );
}

/* ───────────────────────── Target performance model ───────────────────────── */

export const targetModel = [
  { kpi: "Production yield", from: 70, to: 80, unit: "%", change: "+14.3% relative", good: "up" },
  { kpi: "Production losses / wastage", from: 20, to: 16, unit: "%", change: "20% reduction", good: "down" },
  { kpi: "Material utilisation", from: 75, to: 85, unit: "%", change: "+13.3% relative", good: "up" },
  { kpi: "Manufacturing cost per unit", from: 10, to: 8.8, unit: "$", change: "12% reduction", good: "down" },
  { kpi: "Gross profit margin", from: 20, to: 25, unit: "%", change: "+5 percentage points", good: "up" },
] as const;

const fmt = (v: number, unit: string) => (unit === "$" ? `$${v.toFixed(2)}` : `${v}%`);

export function TargetModel() {
  // index 0 = starting position, 1 = target position; loops while visible
  const c = useCycle(2, 3800, { amount: 0.4 });
  const target = c.active === 1;
  const scaleMax = (unit: string) => (unit === "$" ? 12 : 100);

  return (
    <div ref={c.ref} {...c.hoverProps} className="overflow-hidden rounded-[28px] bg-white shadow-[0_20px_50px_rgba(0,61,130,0.10)] ring-1 ring-[#E2E8F0]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4 sm:px-6">
        <div className="inline-flex rounded-full bg-white p-1 ring-1 ring-[#E2E8F0]" role="tablist" aria-label="Starting or target position">
          {["Starting position", "Target position"].map((l, i) => (
            <button
              key={l}
              type="button"
              role="tab"
              aria-selected={c.active === i}
              onClick={() => c.go(i)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                c.active === i ? (i === 1 ? "bg-[#16A34A] text-white" : "bg-[#0F172A] text-white") : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
        <CycleControls playing={c.playing} onToggle={c.toggle} onPrev={c.prev} onNext={c.next} label="performance model" />
      </div>

      <div className="divide-y divide-[#F1F5F9]">
        {targetModel.map((r) => {
          const v = target ? r.to : r.from;
          const max = scaleMax(r.unit);
          return (
            <div key={r.kpi} className="grid grid-cols-1 items-center gap-3 px-5 py-4 sm:px-6 md:grid-cols-[230px_1fr_250px] md:gap-6">
              <div className="text-[15px] font-bold text-[#0F172A]">{r.kpi}</div>
              <div className="relative h-4 rounded-full bg-[#F1F5F9]">
                {/* ghost marker for the other position */}
                <span
                  className="absolute top-1/2 h-6 w-[3px] -translate-y-1/2 rounded-full bg-[#CBD5E1]"
                  style={{ left: `${((target ? r.from : r.to) / max) * 100}%` }}
                  aria-hidden="true"
                />
                <m.div
                  className="h-full rounded-full"
                  style={{ background: target ? GREEN : "#64748B" }}
                  initial={false}
                  animate={{ width: `${(v / max) * 100}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                />
              </div>
              <div className="flex items-baseline justify-between gap-3 md:justify-end">
                <AnimatePresence mode="wait">
                  <m.span
                    key={`${r.kpi}-${c.active}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className={`text-xl font-extrabold ${target ? "text-[#16A34A]" : "text-[#334155]"}`}
                  >
                    {fmt(v, r.unit)}
                  </m.span>
                </AnimatePresence>
                <span className={`whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11.5px] font-bold transition-opacity ${target ? "bg-[#DCFCE7] text-[#166534] opacity-100" : "opacity-0"}`}>
                  {r.change}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ───────────────────────── Headline target figures ───────────────────────── */

function useCount(target: number, run: boolean, decimals = 0) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1300);
      setV(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, run]);
  return v.toFixed(decimals);
}

export function TargetHeadlines() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const yieldUp = useCount(14.3, inView, 1);
  const loss = useCount(20, inView);
  const cost = useCount(12, inView);
  const margin = useCount(5, inView);
  const items = [
    { v: `${yieldUp}%`, k: "Potential yield improvement", d: "70% → 80% production yield" },
    { v: `${loss}%`, k: "Potential reduction in production losses", d: "20% → 16% losses and wastage" },
    { v: `${cost}%`, k: "Potential manufacturing cost reduction", d: "$10.00 → $8.80 per unit" },
    { v: `+${margin} pp`, k: "Potential gross margin improvement", d: "20% → 25% gross margin" },
  ];
  return (
    <div ref={ref} className="grid grid-cols-1 gap-px overflow-hidden rounded-[24px] bg-[#E2E8F0] ring-1 ring-[#E2E8F0] sm:grid-cols-2 lg:grid-cols-4">
      {items.map((i) => (
        <div key={i.k} className="bg-white p-6">
          <div className="text-[36px] font-extrabold leading-none tracking-tight text-[#16A34A]">{i.v}</div>
          <div className="mt-3 text-[15px] font-bold text-[#0F172A]">{i.k}</div>
          <div className="mt-1 text-[13.5px] text-[#64748B]">{i.d}</div>
        </div>
      ))}
    </div>
  );
}
