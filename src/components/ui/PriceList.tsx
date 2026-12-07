import BookingLink from "@/components/booking/BookingLink";
import { price, timmaService, type PriceItem } from "@/data/siteContent";
import { useI18n } from "@/i18n";

/** Hver rad går til samme behandling hos Timma. */
export default function PriceList({ items }: { items: PriceItem[] }) {
  const { t, timmaLanguage } = useI18n();

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id} className="border-b border-powder-line">
          <BookingLink
            href={timmaService(item.id, timmaLanguage)}
            className="flex min-h-17 w-full items-center gap-3 py-3"
          >
            <span className="flex flex-1 flex-col">
              <span className="text-lg font-medium">{t.prices.items[item.id].name}</span>
              <span className="text-sm text-ink-soft">
                {t.prices.details(t.prices.items[item.id].note, t.prices.duration(item.minutes))}
              </span>
            </span>
            <span className="whitespace-nowrap text-lg font-semibold">{price[item.id]}</span>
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
  );
}
