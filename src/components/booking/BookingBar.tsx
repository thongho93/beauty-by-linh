import { useLocation } from "react-router-dom";
import BookingLink from "@/components/booking/BookingLink";
import { barOffers, timmaService } from "@/data/siteContent";
import { useHydrated } from "@/hooks/useHydrated";
import { useI18n } from "@/i18n";

function useBarOffer(): keyof typeof barOffers {
  const { search } = useLocation();
  const { page } = useI18n();
  const hydrated = useHydrated();

  if (page === "vippeloft") return "loft";

  if (hydrated && page === "priser") {
    const view = new URLSearchParams(search).get("vis");
    if (view === "pafyll" || view === "loft") return view;
  }

  return "nytt";
}

/** Fast bestillingsknapp nederst på mobil og nettbrett. */
export default function BookingBar() {
  const { t, timmaLanguage } = useI18n();
  const key = useBarOffer();
  const offer = barOffers[key];

  return (
    <div className="fixed inset-x-0 bottom-0 z-20 flex items-center gap-4 border-t border-line bg-night-raised py-3 pl-5 pr-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-ivory short:static min-[59.375rem]:hidden">
      {/* Med stor skrift på smal skjerm er det bare plass til knappen. */}
      <p className="leading-tight max-[20rem]:hidden">
        <span className="block text-sm text-mist">{t.bar[key]}</span>
        <span className="block whitespace-nowrap text-lg font-semibold">
          {t.common.from(offer.price)}
        </span>
      </p>
      <BookingLink
        href={offer.service ? timmaService(offer.service, timmaLanguage) : undefined}
        className="btn-primary min-w-0 flex-1 px-4"
      >
        {t.common.book}
      </BookingLink>
    </div>
  );
}
