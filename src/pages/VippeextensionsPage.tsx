import { Link } from "react-router-dom";
import CancellationNote from "@/components/ui/CancellationNote";
import FaqList from "@/components/ui/FaqList";
import StyleFinder from "@/components/ui/StyleFinder";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useI18n } from "@/i18n";

export default function VippeextensionsPage() {
  const { t, path } = useI18n();
  usePageMeta("vippeextensions");

  return (
    <>
      <section className="mx-auto max-w-5xl px-5 py-10">
        <h1 className="heading">{t.extensionsPage.heading}</h1>
        <p className="mb-8 mt-3 max-w-xl leading-relaxed text-mist">{t.extensionsPage.intro}</p>
        <h2 className="mb-5 font-display text-2xl">{t.extensionsPage.stylesHeading}</h2>
        <StyleFinder />
        <CancellationNote className="mt-8 max-w-xl text-mist" />
      </section>

      <section className="bg-powder text-ink">
        <div className="mx-auto grid max-w-5xl gap-10 px-5 py-14 md:grid-cols-2">
          <div>
            <h2 className="heading">{t.extensionsPage.beforeHeading}</h2>
            <p className="mt-4 leading-relaxed">{t.extensionsPage.before}</p>
          </div>
          <ol className="flex flex-col">
            {t.extensionsPage.steps.map((step, index) => (
              <li key={step.title} className="flex gap-4 border-t border-powder-line py-4">
                <span className="font-display text-2xl" aria-hidden="true">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="mt-1 leading-relaxed text-ink-soft">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-10 px-5 py-14 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl leading-tight">{t.extensionsPage.refillHeading}</h2>
          <p className="mt-4 leading-relaxed text-mist">{t.extensionsPage.refill}</p>
          {t.extensionsPage.removal ? (
            <>
              <h2 className="mt-8 font-display text-3xl leading-tight">
                {t.extensionsPage.removalHeading}
              </h2>
              <p className="mt-4 leading-relaxed text-mist">{t.extensionsPage.removal}</p>
            </>
          ) : null}
          <Link to={path("priser")} className="text-link mt-6 inline-block">
            {t.services.allPrices}
          </Link>
        </div>
        <div>
          <h2 className="font-display text-3xl leading-tight">{t.extensionsPage.localHeading}</h2>
          <p className="mt-4 leading-relaxed text-mist">{t.extensionsPage.local}</p>
          <Link to={path("kontakt")} className="text-link mt-6 inline-block">
            {t.nav.contact}
          </Link>
        </div>
      </section>

      <FaqList items={t.extensionsPage.faqs} />
    </>
  );
}
