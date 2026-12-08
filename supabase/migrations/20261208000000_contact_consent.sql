-- Optional opt-in to be contacted by text message or email, captured on every
-- public lead form. Additive and defaulted so older clients keep working.
ALTER TABLE public.leads
  ADD COLUMN IF NOT EXISTS contact_consent boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS contact_consent_at timestamptz;

ALTER TABLE public.acquisition_leads
  ADD COLUMN IF NOT EXISTS contact_consent boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS contact_consent_at timestamptz;

COMMENT ON COLUMN public.leads.contact_consent IS 'Visitor ticked the optional text/email contact opt-in on the form.';
COMMENT ON COLUMN public.leads.contact_consent_at IS 'When consent was given (set only when contact_consent is true).';
COMMENT ON COLUMN public.acquisition_leads.contact_consent IS 'Visitor ticked the optional text/email contact opt-in on the form.';
COMMENT ON COLUMN public.acquisition_leads.contact_consent_at IS 'When consent was given (set only when contact_consent is true).';
