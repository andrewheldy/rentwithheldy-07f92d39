-- Marketing (promotional) text/email consent is captured separately from the
-- service/transactional contact consent added in 20261208000000. Additive and
-- defaulted so older clients keep working.
ALTER TABLE public.leads
  ADD COLUMN IF NOT EXISTS marketing_consent boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS marketing_consent_at timestamptz;

ALTER TABLE public.acquisition_leads
  ADD COLUMN IF NOT EXISTS marketing_consent boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS marketing_consent_at timestamptz;

COMMENT ON COLUMN public.leads.contact_consent IS 'Optional opt-in: service/transactional contact (request, rental, service updates) by text or email.';
COMMENT ON COLUMN public.leads.marketing_consent IS 'Separate optional opt-in: promotional texts/emails (offers, discounts).';
COMMENT ON COLUMN public.leads.marketing_consent_at IS 'When marketing consent was given (set only when marketing_consent is true).';
COMMENT ON COLUMN public.acquisition_leads.contact_consent IS 'Optional opt-in: service/transactional contact by text or email.';
COMMENT ON COLUMN public.acquisition_leads.marketing_consent IS 'Separate optional opt-in: promotional texts/emails (offers, discounts).';
COMMENT ON COLUMN public.acquisition_leads.marketing_consent_at IS 'When marketing consent was given (set only when marketing_consent is true).';
