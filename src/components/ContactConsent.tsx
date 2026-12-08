import { Trans, useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

interface ContactConsentProps {
  /** Unique per form so label/checkbox pairing stays valid when forms share a page. */
  id: string;
  /** Controlled mode (multi-step funnels). Omit both for native FormData forms. */
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  className?: string;
}

/**
 * Optional opt-in to be contacted by text message or email. Unchecked by default.
 * In uncontrolled mode it submits `contactConsent=on` with the surrounding <form>.
 */
const ContactConsent = ({ id, checked, onCheckedChange, className }: ContactConsentProps) => {
  const { t } = useTranslation("common");
  const controlled = checked !== undefined;

  return (
    <div className={cn("flex items-start gap-3 sm:col-span-2", className)}>
      <Checkbox
        id={id}
        name="contactConsent"
        className="mt-0.5 h-5 w-5"
        aria-describedby={`${id}-disclosure`}
        {...(controlled
          ? { checked, onCheckedChange: (v) => onCheckedChange?.(v === true) }
          : {})}
      />
      <div className="min-w-0 space-y-1">
        <label htmlFor={id} className="block cursor-pointer text-sm leading-5 text-foreground">
          {t("contactConsent.label")}
        </label>
        <p id={`${id}-disclosure`} className="text-xs leading-5 text-muted-foreground">
          <Trans
            t={t}
            i18nKey="contactConsent.disclosure"
            components={{
              privacy: (
                <Link to="/privacy" className="underline underline-offset-2 hover:text-foreground" />
              ),
            }}
          />
        </p>
      </div>
    </div>
  );
};

export default ContactConsent;
