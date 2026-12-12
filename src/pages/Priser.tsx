import { useSearchParams } from "react-router-dom";
import FaqList from "@/components/ui/FaqList";
import GiftCard from "@/components/ui/GiftCard";
import PriceList from "@/components/ui/PriceList";
import { priceCategories, timma } from "@/data/siteContent";
import { useHydrated } from "@/hooks/useHydrated";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useI18n } from "@/i18n";
import { getStripePaymentLink } from "@/lib/payments";

export default function Priser() {
  const { t, timmaLanguage } = useI18n();
  const [params, setParams] = useSearchParams();
  // Den forhåndsrendrede siden kjenner ikke ?vis=, så det leses først i nettleseren.
  const hydrated = useHydrated();
  const view = hydrated ? params.get("vis") : null;
  const category = priceCategories.find((c) => c.key === view) ?? priceCategories[0];
  const paymentLink = getStripePaymentLink(category.key);

  usePageMeta("priser");

  return (
    <>
      <section className="min-h-[calc(100svh-4rem)] bg-powder text-ink">
        <div className="mx-auto flex max-w-2xl flex-col gap-5 px-5 py-10">
          <div className="flex items-center justify-between gap-4">
            <h1 className="heading">{t.prices.heading}</h1>
            {/* Snarvei, så gavekortet synes uten å rulle forbi hele prislisten. */}
            <a
              href={timma[timmaLanguage].giftCard}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center gap-2 rounded-full border border-ink px-5 font-semibold"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7C9 7 7 6 7 4.5S9.5 2.500 12 7c2.500-4.500 5-4 5-2.500S15 7 12 7z" />
              </svg>
              {t.prices.giftCard}
            </a>
          </div>

          <div className="grid grid-cols-3 gap-1 rounded-full bg-powder-line/60 p-1">
            {priceCategories.map((c) => (
              <button
                key={c.key}
                type="button"
                aria-pressed={c.key === category.key}
                onClick={() => setParams({ vis: c.key }, { replace: true })}
                className="min-h-11 rounded-full px-1 text-sm font-semibold aria-pressed:bg-ink aria-pressed:text-ivory sm:text-base"
              >
                {t.prices.categories[c.key].title}
              </button>
            ))}
          </div>

          {/* Alle kategoriene ligger i HTML-en, slik at søkemotorer ser hver pris. */}
          {priceCategories.map((c) => (
            <div key={c.key} hidden={c.key !== category.key} className="flex flex-col gap-5">
              <h2 className="sr-only">{t.prices.categories[c.key].title}</h2>
              <p className="text-ink-soft">
                {t.prices.categories[c.key].intro} {t.common.tapToBook}
              </p>
              <PriceList items={c.items} />
            </div>
          ))}

          <aside className="flex flex-col gap-2 rounded-2xl border border-powder-line p-5 leading-relaxed">
            <h2 className="text-lg font-semibold">{t.prices.goodToKnow}</h2>
            {/* Regelen om påfyll gjelder bare extensions. */}
            {category.key !== "loft" ? <p>{t.prices.refillPolicy}</p> : null}
            <p>{t.prices.viaTimma}</p>
            <p>{t.prices.cancellation}</p>
            {paymentLink ? (
              <a href={paymentLink} target="_blank" rel="noopener noreferrer" className="text-link">
                {t.prices.deposit}
              </a>
            ) : null}
          </aside>

          <GiftCard heading="h2" />
        </div>
      </section>
      <FaqList items={t.prices.faqs} />
    </>
  );
}
