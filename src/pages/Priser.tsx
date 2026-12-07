import { useSearchParams } from "react-router-dom";
import BookingLink from "@/components/booking/BookingLink";
import { priceCategories, refillPolicy } from "@/data/siteContent";
import { usePageMeta } from "@/hooks/usePageMeta";
import { getStripePaymentLink } from "@/lib/payments";

export default function Priser() {
  const [params, setParams] = useSearchParams();
  const category = priceCategories.find((c) => c.key === params.get("vis")) ?? priceCategories[0];
  const paymentLink = getStripePaymentLink(category.key);

  usePageMeta(
    "Priser på vippeextensions og vippeløft | Lashes by Linh",
    "Priser på nytt sett, påfyll, vippeløft og farging hos Lashes by Linh i Oslo.",
  );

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

        <p className="text-ink-soft">{category.intro} Trykk på en behandling for å bestille.</p>

        <ul>
          {category.items.map((item) => (
            <li key={item.name} className="border-b border-powder-line">
              <BookingLink
                href={item.href}
                className="flex min-h-17 w-full items-center gap-3 py-3"
              >
                <span className="flex flex-1 flex-col">
                  <span className="text-lg font-medium">{item.name}</span>
                  <span className="text-sm text-ink-soft">{item.note}</span>
                </span>
                <span className="whitespace-nowrap text-lg font-semibold">{item.price}</span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </BookingLink>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-2 rounded-2xl bg-powder-raised p-5 leading-relaxed">
          <h2 className="text-lg font-semibold">Godt å vite</h2>
          <p>{refillPolicy}</p>
          <p>Du bestiller og betaler gjennom Timma.</p>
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
