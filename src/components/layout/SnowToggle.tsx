import { useSyncExternalStore } from "react";
import Tooltip from "@/components/ui/Tooltip";
import { bannerContent } from "@/data/banner";
import { useI18n } from "@/i18n";
import { getSnow, getSnowOnServer, subscribeSnow, toggleSnow } from "@/lib/snow";

/** Knappen som slår snøfallet av og på. Finnes bare når banner-skjemaet har snø på. */
export default function SnowToggle() {
  const { t } = useI18n();
  const { available, off } = useSyncExternalStore(subscribeSnow, getSnow, getSnowOnServer);
  if (!bannerContent.sno) return null;

  return (
    <button
      type="button"
      aria-label={t.nav.snow}
      aria-pressed={!off}
      onClick={toggleSnow}
      // Plassen holdes av før nettleseren vet om det snør i dag, så menyen ikke flytter seg.
      className={`group relative grid h-11 w-[min(2.5rem,12.5vw)] shrink-0 place-items-center hover:text-rose ${off ? "text-mist" : "text-ivory"} ${available ? "" : "invisible"}`}
    >
      {/* Ringen viser at flaket er en knapp, og ikke bare pynt. */}
      <span className="grid h-9 w-9 max-w-full place-items-center rounded-full border border-rose/60 group-hover:border-rose">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path
            opacity={off ? 0.45 : 1}
            d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 4l3 2 3-2M9 20l3-2 3 2M4 10.5l3.2.4-.4-3.2M20 13.5l-3.2-.4.4 3.2M4 13.5l3.2-.4-.4 3.2M20 10.5l-3.2.4.4-3.2"
          />
          {/* Av: flaket dempes og får en tydelig skråstrek over. */}
          {off ? <path d="M4 4l16 16" strokeWidth="2.4" className="stroke-ivory" /> : null}
        </svg>
      </span>
      <Tooltip
        text={off ? t.nav.snowOn : t.nav.snowOff}
        className="top-full left-1/2 -translate-x-1/2 pt-1"
      />
    </button>
  );
}
