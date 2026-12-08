// Shared helpers for the two optional opt-ins captured on lead forms:
//   • contact   — service/transactional text or email about the visitor's own
//                 request, rental and service updates
//   • marketing — promotional texts/emails (offers, discounts), captured
//                 separately so each can be agreed to independently
// Both are unchecked by default and never a condition of renting. They are
// stored in dedicated columns, tagged in `leads.notes`, and sent in the
// notification email.

export interface Consent {
  contact: boolean;
  marketing: boolean;
}

export const NO_CONSENT: Consent = { contact: false, marketing: false };

/** Reads both checkboxes from a native form (Radix submits "on" when checked). */
export const readContactConsent = (fd: FormData): Consent => ({
  contact: fd.get("contactConsent") === "on",
  marketing: fd.get("marketingConsent") === "on",
});

const yn = (v: boolean) => (v ? "YES" : "NO");

/** Stable, English-only tag appended to `leads.notes` (internal, not user-facing). */
export const contactConsentTag = (c: Consent): string =>
  `[Consent — service text/email: ${yn(c.contact)} | marketing text/email: ${yn(c.marketing)} @ ${new Date().toISOString()}]`;

/** Stable values sent to /api/send-booking-email. */
export const contactConsentValue = (c: Consent): "yes" | "no" => (c.contact ? "yes" : "no");
export const marketingConsentValue = (c: Consent): "yes" | "no" => (c.marketing ? "yes" : "no");

/** `leads` / `acquisition_leads` columns for both opt-ins; spread into an insert. */
export const contactConsentColumns = (c: Consent) => {
  const now = new Date().toISOString();
  return {
    contact_consent: c.contact,
    contact_consent_at: c.contact ? now : null,
    marketing_consent: c.marketing,
    marketing_consent_at: c.marketing ? now : null,
  };
};
