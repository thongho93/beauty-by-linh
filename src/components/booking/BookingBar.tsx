import { useLocation } from "react-router-dom";
import BookingLink from "@/components/booking/BookingLink";
import { pages } from "@/data/seo";
import { barOffers } from "@/data/siteContent";
import { useHydrated } from "@/hooks/useHydrated";

function useBarOffer() {
  const { pathname, search } = useLocation();
  const hydrated = useHydrated();

  if (pathname.startsWith(pages.vippeloft.path)) return barOffers.loft;

  if (hydrated && pathname.startsWith(pages.priser.path)) {
    const view = new URLSearchParams(search).get("vis");
    if (view === "pafyll" || view === "loft") return barOffers[view];
  }

  return barOffers.nytt;
}

/** Fast bestillingsknapp nederst på mobil og nettbrett. */
export default function BookingBar() {
  const offer = useBarOffer();

  return (
    <div className="fixed inset-x-0 bottom-0 z-20 flex items-center gap-4 border-t border-line bg-night-raised py-3 pl-5 pr-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-ivory min-[950px]:hidden">
      <p className="leading-tight">
        <span className="block text-sm text-mist">{offer.label}</span>
        <span className="block whitespace-nowrap text-lg font-semibold">fra {offer.price}</span>
      </p>
      <BookingLink href={offer.href} className="btn-primary flex-1 px-4">
        Se ledige timer
      </BookingLink>
    </div>
  );
}
