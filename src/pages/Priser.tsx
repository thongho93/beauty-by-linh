import { useSearchParams } from "react-router-dom";
import PriceList from "@/components/ui/PriceList";
import { pages } from "@/data/seo";
import { giftCard, priceCategories, refillPolicy } from "@/data/siteContent";
import { useHydrated } from "@/hooks/useHydrated";
import { usePageMeta } from "@/hooks/usePageMeta";
import { getStripePaymentLink } from "@/lib/payments";

export default function Priser() {
  const [params, setParams] = useSearchParams();
  // Den forhåndsrendrede siden kjenner ikke ?vis=, så det leses først i nettleseren.
  const hydrated = useHydrated();
  const view = hydrated ? params.get("vis") : null;
  const category = priceCategories.find((c) => c.key === view) ?? priceCategories[0];
  const paymentLink = getStripePaymentLink(category.key);

  usePageMeta(pages.priser);

  return (
    <section className="min-h-[calc(100svh-4rem)] bg-powder text-ink">
      <div className="mx-auto flex max-w-2xl flex-col gap-5 px-5 py-10">
        <h1 className="heading">Priser</h1>

        <div className="grid grid-cols-3 gap-1 rounded-full bg-powder-line/60 p-1">
          {priceCategories.map((c) => (
            <button
              key={c.key}
              type="button"
              aria-pressed={c.key === category.key}
              onClick={() => setParams({ vis: c.key }, { replace: true })}
              className="min-h-11 rounded-full px-1 text-sm font-semibold aria-pressed:bg-ink aria-pressed:text-ivory sm:text-base"
            >
              {c.title}
            </button>
          ))}
        </div>

        {/* Alle kategoriene ligger i HTML-en, slik at søkemotorer ser hver pris. */}
        {priceCategories.map((c) => (
          <div key={c.key} hidden={c.key !== category.key} className="flex flex-col gap-5">
            <h2 className="sr-only">{c.title}</h2>
            <p className="text-ink-soft">{c.intro} Trykk på en behandling for å bestille.</p>
            <PriceList items={c.items} />
          </div>
        ))}

        <div className="flex flex-col gap-2 rounded-2xl bg-powder-raised p-5 leading-relaxed">
          <h2 className="text-lg font-semibold">Godt å vite</h2>
          <p>{refillPolicy}</p>
          <p>Du bestiller og betaler gjennom Timma.</p>
          <a href={giftCard.url} target="_blank" rel="noopener noreferrer" className="text-link">
            Kjøp gavekort
          </a>
          {paymentLink ? (
            <a href={paymentLink} target="_blank" rel="noopener noreferrer" className="text-link">
              Betal depositum
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
