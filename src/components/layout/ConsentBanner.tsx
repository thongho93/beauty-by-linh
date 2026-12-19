import { useEffect, useRef, useSyncExternalStore } from "react";
import CloseButton from "@/components/ui/CloseButton";
import FloatingButton from "@/components/ui/FloatingButton";
import { useHydrated } from "@/hooks/useHydrated";
import { useScrolledPast } from "@/hooks/useScrolledPast";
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
  "min-h-11 flex-1 rounded-full border border-ink font-semibold hover:bg-ink hover:text-ivory sm:min-h-12";

// Over bestillingslinjen på mobil og nettbrett, så den fortsatt kan brukes.
const aboveBar = "bottom-[calc(5.75rem+env(safe-area-inset-bottom))] short:bottom-3";

/** Lite ikon nede til venstre som åpner valget igjen. */
function SettingsButton({ label }: { label: string }) {
  // På mobil fyller heroen hele skjermen. Ikonet venter til man har rullet, så det ikke dekker teksten.
  const scrolled = useScrolledPast(() => 80);

  return (
    <FloatingButton
      side="left"
      label={label}
      onClick={askAgain}
      className={scrolled ? "" : "max-[59.375rem]:invisible"}
    >
      <path d="M12 3a9 9 0 1 0 9 9 4 4 0 0 1-4-4 4 4 0 0 1-5-5Z" />
      <path
        d="M8.5 9.5h.01M8 15h.01M13 12.5h.01M15 17h.01"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </FloatingButton>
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
      className={`fixed inset-x-3 z-30 max-h-[calc(100svh-6.5rem)] overflow-y-auto short:max-h-[calc(100svh-1.5rem)] rounded-2xl border border-powder-line bg-powder-raised p-4 text-ink sm:p-5 shadow-2xl sm:w-96 min-[59.375rem]:bottom-6 ${aboveBar} ${reopened ? "sm:right-auto min-[59.375rem]:left-6" : "sm:left-auto min-[59.375rem]:right-6"}`}
    >
      {/* På mobil er første gang en smal stripe uten overskrift: boksen har allerede et navn. */}
      <div className={`flex items-start justify-between gap-3 ${reopened ? "" : "max-sm:hidden"}`}>
        <p className="text-lg font-semibold">{text.title}</p>
        {reopened ? (
          <CloseButton onClick={closeAsk} label={text.close} className="-mt-2 -mr-2" />
        ) : null}
      </div>
      <p className={`text-sm leading-relaxed ${reopened ? "mt-1" : "sm:mt-1"}`}>
        <span className="sm:hidden">{text.short}</span>
        <span className="max-sm:hidden">{text.text}</span>{" "}
        <a href="#personvern" className="underline underline-offset-4">
          {text.more}
        </a>
      </p>
      {reopened ? <p className="mt-3 text-sm font-semibold">{text.current[choice]}</p> : null}
      <div className="mt-3 flex gap-3 sm:mt-4">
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
