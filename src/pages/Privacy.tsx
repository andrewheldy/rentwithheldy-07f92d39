import { useTranslation } from "react-i18next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import EnglishLegalNotice from "@/components/legal/EnglishLegalNotice";
import EnglishLegalContent from "@/components/legal/EnglishLegalContent";
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_HREF } from "@/lib/contact";

const Privacy = () => {
  const { t } = useTranslation(["legal", "common"]);

  return (
  <div className="min-h-screen bg-background flex flex-col">
    <SEO
      title={t("privacy.meta.title")}
      description={t("privacy.meta.description")}
      path="/privacy"
    />
    <Header />
    <main className="flex-1 container mx-auto px-4 py-12 md:py-16 max-w-3xl">
      <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
        {t("privacy.title")}
      </h1>
      <p className="text-sm text-muted-foreground mb-8">
        {t("privacy.lastUpdated", {
          date: t("privacy.effectiveDate"),
        })}
      </p>

      {/* Substantive legal body is English-only (see useEnglishT policy): a
          localized notice precedes it, and the document itself stays LTR even
          in RTL locales. */}
      <EnglishLegalNotice className="mb-8" />

      <EnglishLegalContent className="space-y-8 text-muted-foreground leading-relaxed">
        <section>
          <h2 className="text-xl font-semibold text-foreground mb-2">{t("privacy.overview.heading")}</h2>
          <p>
            {t("privacy.overview.body")}
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-2">
            {t("privacy.collect.heading")}
          </h2>
          <ul className="list-disc ps-6 space-y-2">
            <li>
              <strong>{t("privacy.collect.booking.term")}</strong> — {t("privacy.collect.booking.desc")}
            </li>
            <li>
              <strong>{t("privacy.collect.verification.term")}</strong> — {t("privacy.collect.verification.desc")}
            </li>
            <li>
              <strong>{t("privacy.collect.account.term")}</strong> — {t("privacy.collect.account.desc")}
            </li>
            <li>
              <strong>{t("privacy.collect.communication.term")}</strong> — {t("privacy.collect.communication.desc")}
            </li>
            <li>
              <strong>{t("privacy.collect.siteUsage.term")}</strong> — {t("privacy.collect.siteUsage.desc")}
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-2">
            {t("privacy.use.heading")}
          </h2>
          <ul className="list-disc ps-6 space-y-2">
            {(t("privacy.use.items", { returnObjects: true }) as string[]).map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-2">
            {t("privacy.sharing.heading")}
          </h2>
          <p>
            {t("privacy.sharing.body")}
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-2">
            {t("privacy.sms.heading")}
          </h2>
          <p className="mb-2">{t("privacy.sms.intro")}</p>
          <ul className="list-disc ps-6 space-y-2 mb-3">
            {(t("privacy.sms.items", { returnObjects: true }) as string[]).map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
          <div className="space-y-3">
            {(t("privacy.sms.paragraphs", { returnObjects: true }) as string[]).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-2">
            {t("privacy.accounts.heading")}
          </h2>
          <p>
            {t("privacy.accounts.body")}
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-2">
            {t("privacy.cookies.heading")}
          </h2>
          <p>
            {t("privacy.cookies.body")}
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-2">
            {t("privacy.choices.heading")}
          </h2>
          <p>
            {t("privacy.choices.text")}{" "}
            <a
              href="mailto:heldy@rentwithheldy.com"
              className="text-primary-text underline"
              dir="ltr"
            >
              heldy@rentwithheldy.com
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-2">
            {t("privacy.rights.heading")}
          </h2>
          <p className="mb-2">{t("privacy.rights.intro")}</p>
          <ul className="list-disc ps-6 space-y-2">
            {(t("privacy.rights.items", { returnObjects: true }) as string[]).map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
          <p className="mt-3">{t("privacy.rights.gdprNote")}</p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-foreground mb-2">
            {t("privacy.contact.heading")}
          </h2>
          <p>
            Rent With Heldy<br />
            {t("privacy.contact.address")}<br />
            {t("privacy.contact.phoneLabel")}{" "}
            <a href={CONTACT_PHONE_HREF} className="text-primary-text underline" dir="ltr">
              {CONTACT_PHONE_DISPLAY}
            </a>
            <br />
            {t("privacy.contact.emailLabel")}{" "}
            <a
              href="mailto:heldy@rentwithheldy.com"
              className="text-primary-text underline"
              dir="ltr"
            >
              heldy@rentwithheldy.com
            </a>
          </p>
        </section>
      </EnglishLegalContent>
    </main>
    <Footer />
  </div>
  );
};

export default Privacy;
