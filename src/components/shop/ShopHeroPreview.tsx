"use client";

import { useState } from "react";
import { Check, Sparkles } from "lucide-react";
import { Icon } from "../Icon";

const TABS = [
  {
    label: "D2C",
    stats: [
      { label: "Orders", value: "184" },
      { label: "Prepaid", value: "72%" },
      { label: "Returns", value: "4" },
    ],
    rows: [
      { icon: "globe", channel: "Website", item: "Cold-brew kit × 2", amount: "₹1,598", status: "Paid · UPI" },
      { icon: "store", channel: "Store", item: "Linen shirt, M", amount: "₹2,190", status: "Billed" },
      { icon: "message", channel: "WhatsApp", item: "Restock alert", amount: "12 sent", status: "Delivered" },
    ],
    note: "AI suggests a 10% offer to 38 lapsed buyers.",
  },
  {
    label: "Retail",
    stats: [
      { label: "Sales", value: "₹1.8L" },
      { label: "Stores", value: "3" },
      { label: "Offline", value: "2" },
    ],
    rows: [
      { icon: "receipt", channel: "POS", item: "4 items", amount: "₹3,480", status: "Card" },
      { icon: "boxes", channel: "Transfer", item: "Store A → B", amount: "20 units", status: "Synced" },
      { icon: "shopping-bag", channel: "Website", item: "Pickup order", amount: "₹1,240", status: "Ready" },
    ],
    note: "AI suggests moving 20 slow units from Store A to Store B.",
  },
  {
    label: "F&B",
    stats: [
      { label: "Covers", value: "96" },
      { label: "Direct", value: "58%" },
      { label: "Avg bill", value: "₹420" },
    ],
    rows: [
      { icon: "qr-code", channel: "Table 6", item: "2 dosa + coffee", amount: "₹540", status: "KOT sent" },
      { icon: "utensils", channel: "Swiggy", item: "Paneer bowl × 3", amount: "₹897", status: "Accepted" },
      { icon: "globe", channel: "Direct", item: "Family combo", amount: "₹1,120", status: "Paid" },
    ],
    note: "AI flags paneer cost up 8% and suggests a menu tweak.",
  },
];

export function ShopHeroPreview() {
  const [active, setActive] = useState(0);
  const tab = TABS[active];

  return (
    <div className="relative">
      <div aria-hidden="true" className="absolute -inset-3 rounded-[34px] bg-[linear-gradient(135deg,#033855_0%,#0A6EB4_55%,#7EE7FF_100%)] opacity-[0.16]" />
      <div className="relative rounded-[28px] border border-line bg-white p-4 shadow-[0_30px_70px_-30px_rgba(3,56,85,0.4)] sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="font-sans text-[12px] font-bold text-night">Pinaka Shop · Ops Console</p>
          <span className="pill bg-ice text-night">Illustrative</span>
        </div>

        <div role="tablist" aria-label="Shop preview" className="mt-4 grid grid-cols-3 gap-1.5 rounded-lg bg-frame p-1">
          {TABS.map((t, i) => (
            <button
              key={t.label}
              type="button"
              role="tab"
              id={`shop-hero-tab-${i}`}
              aria-selected={i === active}
              aria-controls="shop-hero-panel"
              onClick={() => setActive(i)}
              className={`rounded-md px-2 py-2 font-sans text-[12px] font-semibold transition-colors ${i === active ? "bg-white text-night shadow-sm" : "text-mute hover:text-night"}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div id="shop-hero-panel" role="tabpanel" aria-labelledby={`shop-hero-tab-${active}`} className="mt-3">
          <div className="grid grid-cols-3 gap-2">
            {tab.stats.map((s) => (
              <div key={s.label} className="rounded-xl bg-frame p-3">
                <p className="text-[10px] font-bold uppercase tracking-[0.06em] text-mute">{s.label}</p>
                <p className="mt-1 font-mono text-[20px] font-bold text-night">{s.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-3 space-y-2">
            {tab.rows.map((r) => (
              <div key={r.channel + r.item} className="flex items-center gap-3 rounded-xl border border-line px-3 py-2.5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-ice text-night">
                  <Icon name={r.icon} className="size-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.06em] text-mute">{r.channel}</span>
                  <span className="block truncate text-[12.5px] font-semibold text-night">{r.item}</span>
                </span>
                <span className="text-right">
                  <span className="block text-[12.5px] font-bold text-night">{r.amount}</span>
                  <span className="block text-[10.5px] font-semibold text-up">{r.status}</span>
                </span>
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-start gap-2 rounded-xl bg-ice/60 px-3 py-2.5">
            <Sparkles className="mt-0.5 size-3.5 shrink-0 text-ocean" />
            <p className="text-[12px] font-medium leading-snug text-night">{tab.note}</p>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-2 border-t border-line pt-3 text-[11px] font-semibold text-slate">
          <span className="flex size-4 items-center justify-center rounded-full bg-up text-white"><Check className="size-3" strokeWidth={3} /></span>
          Stock, payment and customer updated once
        </div>
      </div>
    </div>
  );
}
