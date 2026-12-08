import { useEffect, useSyncExternalStore } from "react";
import { useI18n } from "@/i18n";
import { applyConsent, isAsking, setConsent, subscribe } from "@/lib/analytics";

// Begge valgene skal se like ut, så det er like lett å si nei.
const choiceClass =
  "min-h-12 flex-1 rounded-full border border-ink font-semibold hover:bg-ink hover:text-ivory";

/** Spør om analyse og kart. Ligger over bestillingslinjen, så den fortsatt kan brukes. */
export default function ConsentBanner() {
  const text = useI18n().t.consent;
  // Aldri med i den forhåndsrendrede HTML-en: den vet ikke hva man har valgt.
  const asking = useSyncExternalStore(subscribe, isAsking, () => false);

  useEffect(applyConsent, []);

  if (!asking) return null;

  return (
    <section
      aria-label={text.label}
      className="fixed inset-x-3 bottom-[calc(5.75rem+env(safe-area-inset-bottom))] z-30 rounded-2xl border border-powder-line bg-powder-raised p-5 text-ink shadow-2xl sm:left-auto sm:w-96 min-[950px]:bottom-6 min-[950px]:right-6"
    >
      <p className="text-lg font-semibold">{text.title}</p>
      <p className="mt-1 text-sm leading-relaxed">
        {text.text}{" "}
        <a href="#personvern" className="underline underline-offset-4">
          {text.more}
        </a>
      </p>
      <div className="mt-4 flex gap-3">
        <button type="button" onClick={() => setConsent("denied")} className={choiceClass}>
          {text.reject}
        </button>
        <button type="button" onClick={() => setConsent("granted")} className={choiceClass}>
          {text.accept}
        </button>
      </div>
    </section>
  );
}
