import Image from "next/image";
import {
  ArrowRight, BarChart3, BookOpen, Check, CircleDollarSign, Code2, Cpu,
  Megaphone, PenLine, Play, Rocket, Search, Settings2, ShoppingBag, Tag, UserRound,
} from "lucide-react";
import type { HomeContent } from "@/content/types";
import { asset, href, resolve } from "@/lib/sites";
import { SiteLink } from "../SiteLink";
import { LeadInline } from "../forms/LeadInline";

const tile = "group flex min-w-0 flex-col gap-3 rounded-[20px] p-4 no-underline transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-xl focus-visible:shadow-xl";
const icon = "flex size-7 shrink-0 items-center justify-center rounded-lg text-white";
const badge = "inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-semibold leading-none shadow-[0_3px_9px_#03385526]";

/** Concept A ("Connected hub"): five illustrated businesses, then the shared team. */
function ConnectedHub() {
  return (
    <div aria-label="Explore the five Pinaka businesses" className="grid min-w-0 grid-cols-2 gap-2.5 lg:grid-cols-6 lg:gap-3">
      <SiteLink href={href("labs")} className={`${tile} min-h-[150px] bg-[#d3f0e8] text-night lg:col-span-3`}>
        <span className="flex min-w-0 items-center gap-2 text-sm font-bold">
          <span className={`${icon} bg-[#0f766e]`}><Cpu size={16} aria-hidden /></span>
          Labs <span className="ml-auto text-right text-[11px] font-semibold leading-tight text-[#115e59]">AI &amp; ERP</span>
        </span>
        <span aria-hidden="true" className="mt-auto flex items-center gap-1 text-[11px] font-semibold sm:gap-1.5">
          <span className="rounded-md bg-white px-1.5 py-1.5 sm:px-2">ERP</span>
          <ArrowRight className="size-3 shrink-0 text-[#0f766e]" />
          <span className="rounded-md bg-[#0f766e] px-1.5 py-1.5 text-white sm:px-2">AI agent</span>
          <ArrowRight className="hidden size-3 shrink-0 text-[#0f766e] sm:block" />
          <span className="hidden rounded-md bg-white px-2 py-1.5 sm:inline">App</span>
        </span>
      </SiteLink>

      <SiteLink href={href("labs", "/launchpad")} className={`${tile} min-h-[150px] bg-[#d3ecff] text-night lg:col-span-3`}>
        <span className="flex min-w-0 items-center gap-2 text-sm font-bold">
          <span className={`${icon} bg-[#0369a1]`}><Rocket size={16} aria-hidden /></span>
          Launchpad <span className="ml-auto hidden text-right text-[11px] font-semibold leading-tight text-[#075985] sm:inline">Your AI pod</span>
        </span>
        <span aria-hidden="true" className="mt-auto flex items-center">
          {[
            { Icon: Code2, color: "#0369a1" },
            { Icon: BarChart3, color: "#033855" },
            { Icon: PenLine, color: "#3f8fd6" },
            { Icon: UserRound, color: "#0f766e" },
          ].map(({ Icon, color }, index) => (
            <span key={color} className={`flex size-8 shrink-0 items-center justify-center rounded-full border-[2px] border-[#d3ecff] text-white sm:size-10 ${index ? "-ml-2.5" : ""}`} style={{ background: color }}>
              <Icon size={15} />
            </span>
          ))}
          <span className="ml-1 hidden items-center gap-1 rounded-full bg-white px-2 py-1.5 text-[11px] font-bold sm:inline-flex"><span className="size-1.5 rounded-full bg-green-600" />Pod live</span>
        </span>
      </SiteLink>

      <SiteLink href={href("shop")} className={`${tile} min-h-[170px] bg-night text-white lg:col-span-2`}>
        <span className="flex items-center gap-2 text-sm font-bold">
          <span className={`${icon} bg-[#67e8f9] text-night`}><ShoppingBag size={16} aria-hidden /></span>Shop
        </span>
        <span aria-hidden="true" className="relative mt-auto block h-[100px] max-w-[190px]">
          <span className="absolute bottom-2 left-0 flex h-[84px] w-[112px] flex-col overflow-hidden rounded-lg bg-white shadow-lg">
            <span className="flex h-3 shrink-0 items-center gap-1 bg-slate-200 px-1.5"><i className="size-1 rounded-full bg-slate-400" /><i className="size-1 rounded-full bg-slate-400" /><i className="size-1 rounded-full bg-slate-400" /></span>
            <span className="flex flex-col gap-1 p-1.5"><i className="h-6 rounded bg-[#9cc8ee]" /><span className="flex gap-1">{[0, 1, 2].map((n) => <i key={n} className={`h-5 flex-1 rounded ${n === 1 ? "bg-[#c7dcf5]" : "bg-[#7fa6e8]"}`} />)}</span><i className="h-1 w-1/2 rounded bg-night" /></span>
          </span>
          <span className="absolute bottom-0 right-0 flex h-[84px] w-11 flex-col items-center gap-1 rounded-xl border-2 border-slate-300 bg-white p-1 shadow-lg">
            <i className="h-[3px] w-3 rounded bg-slate-300" /><i className="h-[30px] w-full rounded bg-[#7fa6e8]" /><i className="h-1 w-4/5 rounded bg-slate-200" /><i className="mt-auto h-2.5 w-full rounded bg-green-700" />
          </span>
          <span className="absolute -right-2 -top-2 flex size-7 items-center justify-center rounded-full bg-[#67e8f9] text-night shadow-md"><Tag size={15} /></span>
          <span className="absolute -bottom-2 -left-2 flex size-7 items-center justify-center rounded-full bg-[#67e8f9] text-night shadow-md"><Settings2 size={15} /></span>
        </span>
      </SiteLink>

      <SiteLink href={href("studio")} className={`${tile} min-h-[170px] bg-[#cff7fc] text-night lg:col-span-2`}>
        <span className="flex items-center gap-2 text-sm font-bold">
          <span className={`${icon} bg-[#0e7490]`}><Megaphone size={16} aria-hidden /></span>Studio
        </span>
        <span aria-hidden="true" className="relative mt-auto block h-[84px]">
          <span className="absolute inset-x-0 bottom-0 flex items-end gap-2">
            <span className="flex h-[72px] w-11 shrink-0 items-center justify-center rounded-lg bg-[linear-gradient(#22a7c5,#0e5a72)] text-white"><Play size={16} fill="currentColor" /></span>
            <span className="flex h-14 min-w-0 flex-1 items-end gap-1">
              {[30, 50, 70, 100].map((h, i) => <i key={h} className="flex-1 rounded-t bg-[#1e9dbb]" style={{ height: `${h}%`, opacity: 0.55 + i * 0.15 }} />)}
            </span>
          </span>
          <span className={`${badge} absolute left-0 top-0 bg-[#0e7490] text-white`}><Play size={12} />Media</span>
          <span className={`${badge} absolute right-0 top-8 bg-[#0e7490] text-white`}><Search size={12} />Ads</span>
        </span>
      </SiteLink>

      <SiteLink href={href("books")} className={`${tile} col-span-2 min-h-[170px] bg-[#e6ebf5] text-night sm:col-span-1 lg:col-span-2`}>
        <span className="flex items-center gap-2 text-sm font-bold">
          <span className={`${icon} bg-[#1d4ed8]`}><BookOpen size={16} aria-hidden /></span>Books
        </span>
        <span aria-hidden="true" className="relative mt-auto block h-[84px] rounded-xl bg-white p-2">
          {[0, 1].map((n) => (
            <span key={n} className="absolute left-2 right-2 flex items-center gap-1.5" style={{ top: `${16 + n * 30}px` }}>
              <Check size={12} className="text-[#1d4ed8]" /><i className="h-1.5 flex-1 rounded-full bg-slate-200" />
            </span>
          ))}
          <span className={`${badge} absolute right-2 top-1 bg-[#1d4ed8] text-white`}><BarChart3 size={12} />FP&amp;A</span>
          <span className={`${badge} absolute right-2 top-9 bg-[#1d4ed8] text-white`}><CircleDollarSign size={12} />Accounts</span>
        </span>
      </SiteLink>

      <div className="col-span-2 flex flex-wrap items-center gap-3 rounded-[20px] bg-night p-4 text-white lg:col-span-6 lg:flex-nowrap lg:px-5">
        <span aria-hidden="true" className="flex shrink-0">
          {[
            { Icon: Cpu, color: "#0f766e" }, { Icon: Rocket, color: "#0369a1" },
            { Icon: ShoppingBag, color: "#3f8fd6" }, { Icon: Megaphone, color: "#0e7490" },
            { Icon: BookOpen, color: "#1d4ed8" },
          ].map(({ Icon, color }, index) => (
            <span key={color} className={`flex size-9 items-center justify-center rounded-full border-[2px] border-night text-white sm:size-10 ${index ? "-ml-2.5" : ""}`} style={{ background: color }}><Icon size={15} /></span>
          ))}
        </span>
        <span className="min-w-0 flex-1"><strong className="block text-sm leading-5">One team behind all five</strong><span className="block text-xs text-[#9fe7f5]">Already knows how the pieces fit together</span></span>
        <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white">
          <Image src={asset("/brand/pinaka-mark-official.png")} alt="" width={26} height={26} className="h-auto w-7" />
        </span>
      </div>
    </div>
  );
}

/** Group homepage only: faithful to Concept A; other sites retain their existing heroes. */
export function GroupHero({ data }: { data: HomeContent["hero"] }) {
  return (
    <section className="bg-sand">
      <div className="mx-auto grid w-full max-w-[1200px] items-center gap-12 px-5 pb-20 pt-16 md:px-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14 lg:py-[88px]">
        <div className="min-w-0">
          <p className="eyebrow text-ocean">{data.eyebrow}</p>
          <h1 className="mt-4 text-[clamp(40px,4.5vw,62px)] font-extrabold leading-[1.04] tracking-[-0.035em] text-night">
            {data.titleA}<br /><span className="text-blue">{data.titleB}</span>
          </h1>
          <p className="mt-6 max-w-[500px] text-[17px] leading-[1.6] text-slate">{data.intro}</p>
          <div className="mt-8 [&_form]:!mt-2">
            <p className="text-[13px] font-semibold text-night">Work email</p>
            <LeadInline site="group" buttonLabel="Talk to us" mobileButtonLabel="Talk to us" />
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <SiteLink href={resolve(data.secondary?.path ?? "/founding-clients", "group")} className="font-semibold text-night underline underline-offset-2 hover:text-ocean">
              {data.secondary?.label ?? "Become a founding client"} <span aria-hidden="true">→</span>
            </SiteLink>
            <SiteLink href="https://wa.me/919664369464" className="text-slate hover:text-night">or WhatsApp +91 96643 69464</SiteLink>
          </div>
        </div>
        <ConnectedHub />
      </div>
    </section>
  );
}
