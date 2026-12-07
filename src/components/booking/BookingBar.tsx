import BookingLink from "@/components/booking/BookingLink";
import { lowestNewSetPrice } from "@/data/siteContent";

/** Fast bestillingsknapp nederst på mobil og nettbrett. */
export default function BookingBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-20 flex items-center gap-4 border-t border-line bg-night-raised py-3 pl-5 pr-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-ivory min-[950px]:hidden">
      <p className="leading-tight">
        <span className="block text-sm text-mist">Nytt sett</span>
        <span className="block whitespace-nowrap text-lg font-semibold">
          fra {lowestNewSetPrice}
        </span>
      </p>
      <BookingLink className="btn-primary flex-1 px-4">Se ledige timer</BookingLink>
    </div>
  );
}
