import type { Feature, FormField } from "./types";

/** Phase 1 trust row: only commitments we can keep from day one. Add certifications only once earned. */
export const TRUST: Feature[] = [
  { icon: "lock", title: "NDA by default", text: "Every engagement starts under a mutual NDA. Your plans, numbers and code stay confidential." },
  { icon: "shield", title: "Your data stays yours", text: "Exportable at any time and deleted when we part ways. We never use client data to train shared models." },
  { icon: "users", title: "Access only what's needed", text: "Named, role-based access with no shared logins. Access is reviewed monthly and removed on exit." },
];

export const F = {
  name: { name: "name", label: "Full name", type: "text", required: true } as FormField,
  email: { name: "email", label: "Work email", type: "email", required: true } as FormField,
  phone: { name: "phone", label: "Phone / WhatsApp", type: "tel" } as FormField,
  company: { name: "company", label: "Company", type: "text", required: true } as FormField,
  website: { name: "website", label: "Website", type: "url" } as FormField,
  message: { name: "message", label: "What do you need help with?", type: "textarea" } as FormField,
};

export const BUSINESS_OPTIONS = ["Pinaka Labs — tech, AI, ERP", "Launchpad — AI team or GCC in India", "Pinaka Shop — commerce platform", "Pinaka Studio — marketing", "Pinaka Books — finance", "Not sure yet"];
