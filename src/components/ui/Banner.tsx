import { useEffect, useLayoutEffect, useState } from "react";
import { Link } from "react-router-dom";
import BookingLink from "@/components/booking/BookingLink";
import CloseButton from "@/components/ui/CloseButton";
import {
  bannerContent as banner,
  bannerKey,
  isWithinDates,
  todayInNorway,
  type BannerStyle,
} from "@/data/banner";
import { timma } from "@/data/siteContent";
import { useI18n } from "@/i18n";
import { routes, type PageKey } from "@/i18n/routes";

/** Tre ferdige stiler. Fargene er valgt slik at teksten er lett å lese på alle. */
const styles: Record<BannerStyle, { strip: string; link: string }> = {
  rolig: { strip: "border-line bg-night-raised text-ivory", link: "text-rose" },
  rosa: { strip: "border-rose-ink/20 bg-rose text-rose-ink", link: "text-rose-ink" },
  lys: { strip: "border-powder-line bg-powder text-ink", link: "text-ink" },
  jul: { strip: "border-[#6b2230] bg-[#4a1520] text-ivory", link: "text-[#f0d9a8]" },
};

// useLayoutEffect på serveren gir bare støy, og der trengs den ikke.
const useBeforePaint = typeof window === "undefined" ? useEffect : useLayoutEffect;

function Snowflake({ className }: { className: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 4l3 2 3-2M9 20l3-2 3 2M4 10.5l3.2.4-.4-3.2M20 13.5l-3.2-.4.4 3.2M4 13.5l3.2-.4-.4 3.2M20 10.5l-3.2.4.4-3.2" />
    </svg>
  );
}

function BannerLink({ className }: { className: string }) {
  const { lang, path, timmaLanguage } = useI18n();
  const text = lang === "en" ? banner.lenkeTekst.engelsk : banner.lenkeTekst.norsk;
  if (banner.lenke === "ingen" || !text) return null;

  if (banner.lenke === "bestill") {
    return <BookingLink className={className}>{text}</BookingLink>;
  }
  if (banner.lenke === "gavekort") {
    return (
      <a
        href={timma[timmaLanguage].giftCard}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {text}
      </a>
    );
  }
  if (banner.lenke === "egen") {
    return banner.lenkeAdresse ? (
      <a href={banner.lenkeAdresse} target="_blank" rel="noopener noreferrer" className={className}>
        {text}
      </a>
    ) : null;
  }
  return banner.lenke in routes ? (
    <Link to={path(banner.lenke as PageKey)} className={className}>
      {text}
    </Link>
  ) : null;
}

/**
 * Melding under menyen på forsiden. Den ferdigbygde siden følger byggedatoen. Nettleseren
 * sjekker datoen på nytt før første tegning, slik at en utløpt melding ikke blinker.
 */
export default function Banner() {
  const { lang, t } = useI18n();
  const [visible, setVisible] = useState(() => {
    if (typeof document === "undefined") return banner.aktiv && isWithinDates(todayInNorway());
    // Under hydrering skal første tegning være lik den ferdigbygde siden.
    return document.querySelector("[data-banner]") !== null;
  });

  useBeforePaint(() => {
    let closed = false;
    try {
      closed = sessionStorage.getItem(bannerKey) === "lukket";
    } catch {
      // Nettleseren tillater ikke lagring: meldingen vises, og lukkingen gjelder bare nå.
    }
    setVisible(banner.aktiv && isWithinDates(todayInNorway()) && !closed);
  }, []);

  if (!visible) return null;

  const style = styles[banner.stil] ?? styles.rolig;
  const close = () => {
    setVisible(false);
    try {
      sessionStorage.setItem(bannerKey, "lukket");
    } catch {
      // Se over.
    }
  };

  return (
    <aside data-banner aria-label={t.banner.label} className={`border-b ${style.strip}`}>
      <div className="mx-auto flex min-h-12 max-w-7xl items-center gap-3 px-5 py-1 lg:px-12">
        {banner.stil === "jul" ? <Snowflake className={style.link} /> : null}
        <p className="min-w-0 flex-1 wrap-anywhere text-sm leading-snug min-[59.375rem]:text-center min-[59.375rem]:text-base">
          {lang === "en" ? banner.tekst.engelsk : banner.tekst.norsk}{" "}
          <BannerLink
            className={`${style.link} inline-block font-semibold underline underline-offset-4`}
          />
        </p>
        <CloseButton onClick={close} label={t.banner.close} className="-mr-3" />
      </div>
    </aside>
  );
}
