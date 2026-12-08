// Shared helpers for the "may we text/email you?" opt-in captured on lead forms.
// The checkbox is optional and unchecked by default (consent is never a
// condition of renting). The choice is stored with the lead as a notes tag and
// sent in the notification email so the team can see it on every lead.

/** FormData value of the `contactConsent` checkbox (Radix submits "on"). */
export const readContactConsent = (fd: FormData): boolean =>
  fd.get("contactConsent") === "on";

/** Stable, English-only tag appended to `leads.notes` (internal, not user-facing). */
export const contactConsentTag = (granted: boolean): string =>
  `[Contact consent (text/email): ${granted ? "YES" : "NO"} @ ${new Date().toISOString()}]`;

/** Stable value sent to /api/send-booking-email as `contactConsent`. */
export const contactConsentValue = (granted: boolean): "yes" | "no" =>
  granted ? "yes" : "no";

/** `leads` / `acquisition_leads` columns for the opt-in; spread into an insert. */
export const contactConsentColumns = (granted: boolean) => ({
  contact_consent: granted,
  contact_consent_at: granted ? new Date().toISOString() : null,
});
