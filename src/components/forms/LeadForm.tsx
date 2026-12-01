"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, MessageCircle } from "lucide-react";
import type { FormField } from "@/content/types";
import { CONTACT_EMAIL, PARENT, href, type SiteKey } from "@/lib/sites";
import { FORM_ENDPOINT, mailtoHref, submitLead } from "@/lib/forms";

/**
 * Lead form.
 *
 * With NEXT_PUBLIC_FORM_ENDPOINT set it posts the envelope from lib/forms.ts to the backend in
 * `forms/` (open source, self-hosted). Without one it opens a mail draft — and says so, rather
 * than pretending the enquiry was received.
 */
export function LeadForm({
  fields,
  submit,
  subject,
  site,
}: {
  fields: FormField[];
  submit: string;
  subject: string;
  site: SiteKey;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const uid = useId();
  const [state, setState] = useState<"idle" | "sending" | "mailto" | "sent" | "error">("idle");

  useEffect(() => {
    const email = new URLSearchParams(window.location.search).get("email");
    const input = formRef.current?.querySelector<HTMLInputElement>('input[name="email"]');
    if (email && input) input.value = email;
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;

    // Honeypot: a real person never fills a field they cannot see.
    if (raw._gotcha) return;

    const { _gotcha: _ignored, consent: _consent, ...data } = raw;

    if (!FORM_ENDPOINT) {
      window.location.href = mailtoHref(subject, data);
      // Nothing has been sent yet — the visitor still has to press send in their mail app.
      setState("mailto");
      return;
    }

    setState("sending");
    try {
      const ok = await submitLead({
        form: subject,
        site,
        page: window.location.href,
        name: data.name ?? "",
        email: data.email ?? "",
        consent: true,
        data,
      });
      if (ok) {
        form.reset();
        setState("sent");
      } else {
        setState("error");
      }
    } catch {
      setState("error");
    }
  }

  if (state === "mailto") {
    return (
      <div className="ui-card flex flex-col items-start gap-3 p-8" role="status">
        <p className="font-sans text-[20px] font-semibold text-night">One more step — press send.</p>
        <p className="text-slate">
          We&apos;ve opened your email app with these details filled in. Your enquiry reaches us when you send that
          email.
        </p>
        <a href={`mailto:${CONTACT_EMAIL}`} className="link-arrow text-night">Or email {CONTACT_EMAIL}</a>
      </div>
    );
  }

  if (state === "sent") {
    return (
      <div className="ui-card flex flex-col items-start gap-3 p-8" role="status">
        <span className="inline-flex size-9 items-center justify-center rounded-full bg-up text-white"><Check className="size-5" /></span>
        <p className="font-sans text-[20px] font-semibold text-night">Thanks — we&apos;ve got it.</p>
        <p className="text-slate">We reply within one working day.</p>
      </div>
    );
  }

  const base = "w-full rounded-md border border-line bg-white px-3 text-[15px] text-night placeholder:text-mute focus:border-ocean focus:outline-none focus:ring-2 focus:ring-ocean/25";

  return (
    <form ref={formRef} onSubmit={onSubmit} className="ui-card grid gap-4 p-6 md:grid-cols-2 md:p-8">
      {fields.map((f) => {
        const id = `${uid}-${f.name}`;
        const wide = f.type === "textarea" || (fields.length % 2 === 1 && f === fields[fields.length - 1]);
        return (
          <div key={f.name} className={wide ? "md:col-span-2" : ""}>
            <label htmlFor={id} className="mb-1.5 block font-sans text-[13px] font-semibold text-night">
              {f.label}{f.required ? <span className="text-down"> *</span> : null}
            </label>
            {f.type === "select" ? (
              <select id={id} name={f.name} required={f.required} className={`${base} h-11`} defaultValue="">
                <option value="" disabled>Choose one</option>
                {f.options?.map((o) => <option key={o}>{o}</option>)}
              </select>
            ) : f.type === "textarea" ? (
              <textarea id={id} name={f.name} required={f.required} rows={4} className={`${base} py-2.5`} />
            ) : (
              <input id={id} name={f.name} type={f.type} required={f.required} className={`${base} h-11`}
                autoComplete={f.type === "email" ? "email" : f.type === "tel" ? "tel" : f.name === "name" ? "name" : f.name === "company" ? "organization" : undefined} />
            )}
          </div>
        );
      })}

      {/* Honeypot — hidden from people, irresistible to bots. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${uid}-gotcha`}>Leave this field empty</label>
        <input id={`${uid}-gotcha`} name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <label htmlFor={`${uid}-consent`} className="flex items-start gap-2.5 md:col-span-2">
        <input id={`${uid}-consent`} name="consent" type="checkbox" required className="mt-0.5 size-4 shrink-0 rounded border-line" />
        <span className="text-[12.5px] leading-snug text-slate">
          I agree to Pinaka Play contacting me about this enquiry. Details are handled as described in the{" "}
          <a href={href("group", "/privacy")} className="underline underline-offset-2 hover:text-night">privacy policy</a>.
        </span>
      </label>

      <div className="flex flex-col items-start gap-3 md:col-span-2">
        <button type="submit" className="btn-primary h-11 px-5" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : submit}
        </button>
        {state === "error" && (
          <p className="text-[14px] text-down" role="alert">
            That didn&apos;t send. Please email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="underline">{CONTACT_EMAIL}</a> or{" "}
            <a href={PARENT.whatsapp} className="inline-flex items-center gap-1 underline">
              message us on WhatsApp <MessageCircle className="size-3.5" aria-hidden="true" />
            </a>
            .
          </p>
        )}
        <p className="text-[12px] text-mute">We use your details only to reply to you. NDA available on request.</p>
      </div>
    </form>
  );
}
