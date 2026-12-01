import type { SiteKey } from "./sites";
import { CONTACT_EMAIL } from "./sites";

/**
 * Where leads are POSTed. Any endpoint that accepts the JSON envelope below works — the
 * `forms/` directory in this repo ships a PocketBase setup that does.
 */
export const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "";

export type LeadPayload = {
  /** Which form this came from, e.g. "Website enquiry". */
  form: string;
  site: SiteKey;
  /** Full URL, so a lead can be traced back to the page that produced it. */
  page: string;
  name: string;
  email: string;
  consent: true;
  /** Every field the form collected, unflattened — the forms differ per page. */
  data: Record<string, string>;
};

export async function submitLead(payload: LeadPayload): Promise<boolean> {
  const res = await fetch(FORM_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ ...payload, submittedAt: new Date().toISOString() }),
  });
  return res.ok;
}

/** Plain-text email draft, used when no endpoint is configured yet. */
export function mailtoHref(subject: string, data: Record<string, string>): string {
  const body = Object.entries(data)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
