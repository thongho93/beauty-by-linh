import BookingLink from "@/components/booking/BookingLink";
import type { PriceItem } from "@/data/siteContent";

/** Hver rad går til samme behandling hos Timma. */
export default function PriceList({ items }: { items: PriceItem[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.name} className="border-b border-powder-line">
          <BookingLink href={item.href} className="flex min-h-17 w-full items-center gap-3 py-3">
            <span className="flex flex-1 flex-col">
              <span className="text-lg font-medium">{item.name}</span>
              <span className="text-sm text-ink-soft">
                {item.note}, ca. {item.duration}
              </span>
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
  );
}
