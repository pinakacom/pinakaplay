"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import type { FormField } from "@/content/types";
import { CONTACT_EMAIL } from "@/lib/sites";

const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "";

/**
 * Lead form. If NEXT_PUBLIC_FORM_ENDPOINT is set (Formspree, HubSpot, a webhook…), posts JSON there.
 * Otherwise opens an email draft to CONTACT_EMAIL so no enquiry is lost before a form service is connected.
 */
export function LeadForm({ fields, submit, subject }: { fields: FormField[]; submit: string; subject: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, setState] = useState<"idle" | "sending" | "mailto" | "sent" | "error">("idle");

  useEffect(() => {
    const email = new URLSearchParams(window.location.search).get("email");
    const input = formRef.current?.querySelector<HTMLInputElement>('input[name="email"]');
    if (email && input) input.value = email;
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
    if (!ENDPOINT) {
      const body = Object.entries(data).map(([k, v]) => `${k}: ${v}`).join("\n");
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      // Nothing has been sent yet — the visitor still has to press send in their mail app.
      setState("mailto");
      return;
    }
    setState("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, _subject: subject, page: window.location.href }),
      });
      setState(res.ok ? "sent" : "error");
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

  return (
    <form ref={formRef} onSubmit={onSubmit} className="ui-card grid gap-4 p-6 md:grid-cols-2 md:p-8">
      {fields.map((f) => {
        const id = `f-${f.name}`;
        const wide = f.type === "textarea" || fields.length % 2 === 1 && f === fields[fields.length - 1];
        const base = "w-full rounded-md border border-line bg-white px-3 text-[15px] text-night placeholder:text-mute focus:border-ocean focus:outline-none focus:ring-2 focus:ring-ocean/25";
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
      <div className="flex flex-col items-start gap-3 md:col-span-2">
        <button type="submit" className="btn-primary h-11 px-5" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : submit}
        </button>
        {state === "error" && <p className="text-[14px] text-down" role="alert">Something went wrong. Please email {CONTACT_EMAIL}.</p>}
        <p className="text-[12px] text-mute">We use your details only to reply to you. NDA available on request.</p>
      </div>
    </form>
  );
}
