import { useSyncExternalStore } from "react";
import { business } from "@/data/siteContent";
import { useI18n } from "@/i18n";
import { allowMap, isMapAllowed, subscribe } from "@/lib/analytics";

/** Samme høyde før og etter at kartet lastes, så ingenting hopper. */
const boxClass = "h-80 w-full rounded-2xl border border-powder-line sm:h-96 md:col-span-2 lg:h-112";

/** Kart fra Google. Uten samtykke lastes ingenting derfra før man ber om det. */
export default function SalonMap() {
  const { t, lang } = useI18n();
  const text = t.contact.map;
  const allowed = useSyncExternalStore(subscribe, isMapAllowed, () => false);

  if (allowed) {
    // Bare adressen: med salongnavnet foran viste Google et kart uten markering.
    const place = `${business.street}, ${business.city}`;
    return (
      <iframe
        title={text.title}
        src={`https://maps.google.com/maps?q=${encodeURIComponent(place)}&z=16&hl=${lang === "en" ? "en" : "no"}&output=embed`}
        loading="lazy"
        allowFullScreen
        className={boxClass}
      />
    );
  }

  return (
    <div
      className={`flex flex-col items-center justify-center gap-4 bg-powder-raised px-5 text-center ${boxClass}`}
    >
      <p className="text-lg font-semibold">
        {business.street}, {business.city}
      </p>
      <button
        type="button"
        onClick={allowMap}
        className="min-h-12 rounded-full bg-ink px-8 font-semibold text-ivory"
      >
        {text.show}
      </button>
      <p className="max-w-md text-sm leading-relaxed text-ink-soft">
        {text.note}{" "}
        <a href="#personvern" className="underline underline-offset-4">
          {t.consent.more}
        </a>
      </p>
    </div>
  );
}
