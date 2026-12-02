import { ArrowRight } from "lucide-react";
import { CALENDLY_URL, CONTACT_EMAIL, PARENT } from "@/lib/sites";
import { Icon } from "../Icon";

/** The three contact channels: WhatsApp, Calendly or email. */
export function ContactOptions({ subject = "Pinaka Play enquiry" }: { subject?: string }) {
  const mail = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
  return (
    <div className="grid gap-3 md:grid-cols-3">
      <a href={PARENT.whatsapp} className="group flex flex-col rounded-2xl border border-line bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_34px_-26px_rgba(3,56,85,0.5)]">
        <span className="flex size-10 items-center justify-center rounded-xl bg-[#E3F4EC] text-up"><Icon name="message" className="size-5" /></span>
        <p className="mt-4 text-[16px] font-semibold text-night">WhatsApp</p>
        <p className="mt-1 flex-1 text-[12.5px] leading-5 text-slate">Message the team. Usually the fastest reply.</p>
        <span className="link-arrow mt-4 text-[13px] text-night">Chat on WhatsApp <ArrowRight className="size-3.5" /></span>
      </a>
      <a href={CALENDLY_URL} className="group flex flex-col rounded-2xl border border-line bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_34px_-26px_rgba(3,56,85,0.5)]">
        <span className="flex size-10 items-center justify-center rounded-xl bg-ice text-night"><Icon name="calendar" className="size-5" /></span>
        <p className="mt-4 text-[16px] font-semibold text-night">Book a meeting</p>
        <p className="mt-1 flex-1 text-[12.5px] leading-5 text-slate">Pick a 30-minute slot on Calendly.</p>
        <span className="link-arrow mt-4 text-[13px] text-night">Choose a time <ArrowRight className="size-3.5" /></span>
      </a>
      <a href={mail} className="group flex flex-col rounded-2xl border border-line bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_34px_-26px_rgba(3,56,85,0.5)]">
        <span className="flex size-10 items-center justify-center rounded-xl bg-[#FFE9E1] text-[#B83D24]"><Icon name="file" className="size-5" /></span>
        <p className="mt-4 text-[16px] font-semibold text-night">Email us</p>
        <p className="mt-1 flex-1 text-[12.5px] leading-5 text-slate">{CONTACT_EMAIL}</p>
        <span className="link-arrow mt-4 text-[13px] text-night">Write to us <ArrowRight className="size-3.5" /></span>
      </a>
    </div>
  );
}

export function ContactCta({ title, intro, subject }: { title: string; intro?: string; subject?: string }) {
  return (
    <section className="section bg-paper">
      <div className="container-x">
        <div className="reveal max-w-[680px]">
          <p className="eyebrow text-mute">Contact</p>
          <h2 className="h-section mt-3 text-night">{title}</h2>
          {intro && <p className="mt-4 text-slate">{intro}</p>}
        </div>
        <div className="mt-8">
          <ContactOptions subject={subject} />
        </div>
      </div>
    </section>
  );
}
