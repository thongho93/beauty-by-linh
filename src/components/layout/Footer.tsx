import { useEffect, type ReactNode } from "react";
import { Link } from "react-router-dom";
import ContactSection from "@/components/layout/ContactSection";
import { navItems } from "@/components/layout/navItems";
import { business } from "@/data/siteContent";
import { useI18n } from "@/i18n";
import { askAgain } from "@/lib/analytics";

const linkClass = "flex min-h-11 items-center hover:text-rose";

/** Lang tekst ligger lukket til man trenger den, men er alltid med i HTML-en. */
function Fold({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <details id={id} className="group scroll-mt-20 border-b border-line">
      <summary className="flex min-h-14 list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
        {title}
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          aria-hidden="true"
          className="shrink-0 text-rose group-open:rotate-180"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </summary>
      <div className="max-w-2xl space-y-3 pb-6 text-sm leading-relaxed text-mist">{children}</div>
    </details>
  );
}

/** En lenke til «#personvern» skal også åpne delen den peker på. */
function useOpenOnLink() {
  useEffect(() => {
    const open = (hash: string) => {
      const target = document.getElementById(hash.slice(1));
      if (!(target instanceof HTMLDetailsElement)) return null;
      target.open = true;
      return target;
    };
    // Klikk, ikke «hashchange»: adressen kan ende slik fra før.
    const onClick = (event: MouseEvent) => {
      const href = (event.target as Element).closest?.('a[href^="#"]')?.getAttribute("href");
      if (href) open(href);
    };

    open(window.location.hash)?.scrollIntoView();
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
}

export default function Footer() {
  const { t, page, path } = useI18n();
  // På «Kontakt» er kontaktdelen selve siden, så den gjentas ikke her.
  const showContact = page !== "kontakt";
  const links = [
    ...navItems.map((item) => ({ page: item.page, label: t.nav[item.label] })),
    { page: "tjenester" as const, label: t.footer.allServices },
  ];
  useOpenOnLink();

  return (
    <footer className="pb-[calc(5.5rem+env(safe-area-inset-bottom))] short:pb-0 min-[59.375rem]:pb-0">
      {showContact ? <ContactSection compact /> : null}

      <div className="mx-auto max-w-6xl px-5 pt-12 pb-6 lg:px-12">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div>
            <Link to={path("home")} aria-label={t.nav.logo} className="inline-block">
              <img
                src="/img/logo-transparent.png"
                alt=""
                width={109}
                height={80}
                loading="lazy"
                className="h-20 w-auto"
              />
            </Link>
            <p className="mt-3 max-w-xs leading-relaxed text-mist">{t.footer.tagline}</p>
          </div>

          <nav aria-label={t.footer.menu}>
            {/* To kolonner, men bare én når skriften er så stor at to ikke får plass. */}
            <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(7.5rem,38vw),1fr))] gap-x-8 wrap-anywhere md:grid-cols-[repeat(3,auto)] md:gap-x-12">
              {links.map((link) => (
                <li key={link.page}>
                  <Link to={path(link.page)} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={business.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Instagram
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 border-t border-line">
          <Fold id="personvern" title={t.footer.privacy}>
            <p>{t.footer.privacyText}</p>
            <p>{t.footer.privacyAnalytics}</p>
            <p>{t.footer.privacyRights(business.email)}</p>
            <button type="button" onClick={askAgain} className="text-link">
              {t.footer.changeConsent}
            </button>
          </Fold>
        </div>

        {/* Årstallet kan ha skiftet siden siden ble bygget. Innrykket gir plass til samtykke-ikonet. */}
        <p suppressHydrationWarning className="mt-6 pl-12 text-sm text-mist min-[59.375rem]:pl-6">
          © {new Date().getFullYear()} {business.name}
        </p>
      </div>
    </footer>
  );
}
