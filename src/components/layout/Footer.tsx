import { Link, useLocation } from "react-router-dom";
import ContactSection from "@/components/layout/ContactSection";
import { pages } from "@/data/seo";
import { business } from "@/data/siteContent";

export default function Footer() {
  const { pathname } = useLocation();
  // På «Finn meg» er kontaktdelen selve siden, så den gjentas ikke her.
  const showContact = !pathname.startsWith(pages.finnMeg.path);

  return (
    <footer className="pb-[calc(5.5rem+env(safe-area-inset-bottom))] min-[950px]:pb-0">
      {showContact ? <ContactSection /> : null}

      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-10 text-sm leading-relaxed text-mist sm:grid-cols-2 lg:px-12">
        <section id="vilkar" className="scroll-mt-20">
          <h2 className="text-base font-semibold text-ivory">Vilkår</h2>
          <p className="mt-1">
            Avbestilling må skje i god tid før timen. Ved for sen avbestilling kan gebyr forekomme.
          </p>
        </section>
        <section id="personvern" className="scroll-mt-20">
          <h2 className="text-base font-semibold text-ivory">Personvern</h2>
          <p className="mt-1">
            Meldinger fra skjemaet sendes via Netlify, som drifter nettsiden. Opplysningene brukes
            bare til å svare deg.
          </p>
        </section>
        {/* Årstallet kan ha skiftet siden siden ble bygget. */}
        <p suppressHydrationWarning>
          © {new Date().getFullYear()} {business.name}
        </p>
        <Link to={pages.tjenester.path} className="text-link justify-self-start">
          Alle behandlinger
        </Link>
      </div>
    </footer>
  );
}
