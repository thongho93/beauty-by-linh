import { Link } from "react-router-dom";
import ContactSection from "@/components/layout/ContactSection";
import { business } from "@/data/siteContent";
import { useI18n } from "@/i18n";
import { askAgain } from "@/lib/analytics";

export default function Footer() {
  const { t, page, path } = useI18n();
  // På «Kontakt» er kontaktdelen selve siden, så den gjentas ikke her.
  const showContact = page !== "kontakt";

  return (
    <footer className="pb-[calc(5.5rem+env(safe-area-inset-bottom))] min-[950px]:pb-0">
      {showContact ? <ContactSection /> : null}

      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-10 text-sm leading-relaxed text-mist sm:grid-cols-2 lg:px-12">
        <section id="vilkar" className="scroll-mt-20">
          <h2 className="text-base font-semibold text-ivory">{t.footer.terms}</h2>
          <p className="mt-1">{t.footer.termsText}</p>
        </section>
        <section id="personvern" className="scroll-mt-20">
          <h2 className="text-base font-semibold text-ivory">{t.footer.privacy}</h2>
          <p className="mt-1">{t.footer.privacyText}</p>
          <p className="mt-3">{t.footer.privacyAnalytics}</p>
          <p className="mt-3">{t.footer.privacyRights(business.email)}</p>
          <button type="button" onClick={askAgain} className="text-link">
            {t.footer.changeConsent}
          </button>
        </section>
        {/* Årstallet kan ha skiftet siden siden ble bygget. */}
        <p suppressHydrationWarning>
          © {new Date().getFullYear()} {business.name}
        </p>
        <Link to={path("tjenester")} className="text-link justify-self-start">
          {t.footer.allServices}
        </Link>
      </div>
    </footer>
  );
}
