import { Trans, useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

interface ContactConsentProps {
  /** Unique per form so label/checkbox pairing stays valid when forms share a page. */
  id: string;
  /** Controlled mode (multi-step funnels). Omit all four for native FormData forms. */
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  marketingChecked?: boolean;
  onMarketingCheckedChange?: (checked: boolean) => void;
  className?: string;
}

/**
 * Two independent, optional, unchecked-by-default opt-ins:
 *  1. service contact (text/email about the visitor's request, rental, service updates)
 *  2. marketing (promotional texts/emails)
 * In uncontrolled mode they submit `contactConsent=on` / `marketingConsent=on`
 * with the surrounding <form>.
 */
const ContactConsent = ({
  id,
  checked,
  onCheckedChange,
  marketingChecked,
  onMarketingCheckedChange,
  className,
}: ContactConsentProps) => {
  const { t } = useTranslation("common");
  const marketingId = `${id}-marketing`;

  const row = (
    boxId: string,
    name: string,
    label: string,
    value: boolean | undefined,
    onChange: ((v: boolean) => void) | undefined,
    describedBy?: string,
  ) => (
    <div className="flex items-start gap-3">
      <Checkbox
        id={boxId}
        name={name}
        className="mt-0.5 h-5 w-5"
        aria-describedby={describedBy}
        {...(value !== undefined ? { checked: value, onCheckedChange: (v) => onChange?.(v === true) } : {})}
      />
      <label htmlFor={boxId} className="block min-w-0 cursor-pointer text-sm leading-5 text-foreground">
        {label}
      </label>
    </div>
  );

  return (
    <div className={cn("space-y-3 sm:col-span-2", className)}>
      {row(id, "contactConsent", t("contactConsent.label"), checked, onCheckedChange, `${id}-disclosure`)}
      {row(marketingId, "marketingConsent", t("contactConsent.marketingLabel"), marketingChecked, onMarketingCheckedChange, `${id}-disclosure`)}
      <p id={`${id}-disclosure`} className="text-xs leading-5 text-muted-foreground">
        <Trans
          t={t}
          i18nKey="contactConsent.disclosure"
          components={{
            privacy: <Link to="/privacy" className="underline underline-offset-2 hover:text-foreground" />,
          }}
        />
      </p>
    </div>
  );
};

export default ContactConsent;
