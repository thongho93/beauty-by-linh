import { useEffect, useRef, useSyncExternalStore } from "react";
import CloseButton from "@/components/ui/CloseButton";
import { useHydrated } from "@/hooks/useHydrated";
import { useI18n } from "@/i18n";
import {
  applyConsent,
  askAgain,
  closeAsk,
  getConsent,
  isAsking,
  setConsent,
  subscribe,
} from "@/lib/analytics";

// Begge valgene skal se like ut, så det er like lett å si nei.
const choiceClass =
  "min-h-12 flex-1 rounded-full border border-ink font-semibold hover:bg-ink hover:text-ivory";

// Over bestillingslinjen på mobil og nettbrett, så den fortsatt kan brukes.
const aboveBar = "bottom-[calc(5.75rem+env(safe-area-inset-bottom))]";

function subscribeScroll(listener: () => void) {
  window.addEventListener("scroll", listener, { passive: true });
  return () => window.removeEventListener("scroll", listener);
}

/** Lite ikon nede til venstre som åpner valget igjen. */
function SettingsButton({ label }: { label: string }) {
  // På mobil fyller heroen hele skjermen. Ikonet venter til man har rullet, så det ikke dekker teksten.
  const scrolled = useSyncExternalStore(
    subscribeScroll,
    () => window.scrollY > 80,
    () => false,
  );

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={askAgain}
      className={`fixed left-3 z-20 grid h-11 w-11 place-items-center rounded-full border border-rose bg-night-raised text-rose shadow-lg hover:text-ivory min-[950px]:bottom-5 min-[950px]:left-5 ${aboveBar} ${scrolled ? "" : "max-[950px]:invisible"}`}
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        <path d="M12 3a9 9 0 1 0 9 9 4 4 0 0 1-4-4 4 4 0 0 1-5-5Z" />
        <path
          d="M8.5 9.5h.01M8 15h.01M13 12.5h.01M15 17h.01"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}

/** Spør om analyse og kart. Når man har svart, ligger valget bak ikonet nede til venstre. */
export default function ConsentBanner() {
  const text = useI18n().t.consent;
  // Aldri med i den forhåndsrendrede HTML-en: den vet ikke hva man har valgt.
  const asking = useSyncExternalStore(subscribe, isAsking, () => false);
  const choice = useSyncExternalStore(subscribe, getConsent, () => null);
  const hydrated = useHydrated();
  const panel = useRef<HTMLElement>(null);
  const reopened = asking && choice !== null;

  useEffect(applyConsent, []);

  // Har man åpnet valget selv, flyttes fokus dit, så Escape og tastaturet virker.
  useEffect(() => {
    if (reopened) panel.current?.focus();
  }, [reopened]);

  if (!asking) return hydrated ? <SettingsButton label={text.settings} /> : null;

  return (
    <section
      ref={panel}
      tabIndex={-1}
      aria-label={text.label}
      onKeyDown={(event) => {
        if (reopened && event.key === "Escape") closeAsk();
      }}
      // Første gang står det til høyre, så det ikke dekker knappen i heroen.
      // Åpnet fra ikonet står det til venstre, der man trykket.
      className={`fixed inset-x-3 z-30 rounded-2xl border border-powder-line bg-powder-raised p-5 text-ink shadow-2xl sm:w-96 min-[950px]:bottom-6 ${aboveBar} ${reopened ? "sm:right-auto min-[950px]:left-6" : "sm:left-auto min-[950px]:right-6"}`}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-lg font-semibold">{text.title}</p>
        {reopened ? (
          <CloseButton onClick={closeAsk} label={text.close} className="-mt-2 -mr-2" />
        ) : null}
      </div>
      <p className="mt-1 text-sm leading-relaxed">
        {text.text}{" "}
        <a href="#personvern" className="underline underline-offset-4">
          {text.more}
        </a>
      </p>
      {reopened ? <p className="mt-3 text-sm font-semibold">{text.current[choice]}</p> : null}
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
