import { useEffect, useLayoutEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import BookingLink from "@/components/booking/BookingLink";
import CloseButton from "@/components/ui/CloseButton";
import Fireworks from "@/components/ui/Fireworks";
import Garland from "@/components/ui/Garland";
import {
  bannerKey,
  currentBanner,
  messages,
  todayInNorway,
  type BannerMessage,
  type BannerStyle,
} from "@/data/banner";
import { timma } from "@/data/siteContent";
import { useI18n } from "@/i18n";
import { routes, type PageKey } from "@/i18n/routes";

/** Fem ferdige stiler. Fargene er valgt slik at teksten er lett å lese på alle. */
const styles: Record<BannerStyle, { strip: string; link: string }> = {
  rolig: { strip: "border-line bg-night-raised text-ivory", link: "text-rose" },
  rosa: { strip: "border-rose-ink/20 bg-rose text-rose-ink", link: "text-rose-ink" },
  lys: { strip: "border-powder-line bg-powder text-ink", link: "text-ink" },
  jul: {
    strip:
      "relative border-[#f0d9a8]/40 bg-[#4a1520] bg-radial-[at_top] from-[#6b2233] to-[#4a1520] text-ivory",
    link: "bg-[#f0d9a8] text-[#3a1018] hover:bg-ivory",
  },
  nyttar: {
    strip:
      "relative border-[#f0d9a8]/40 bg-[#10142c] bg-radial-[at_top] from-[#242b59] to-[#10142c] text-ivory",
    link: "bg-[#f0d9a8] text-[#10142c] hover:bg-ivory",
  },
};

/** Stilene med pynt, stor hilsen og knapp. */
const festive: Partial<Record<BannerStyle, () => ReactNode>> = {
  jul: Garland,
  nyttar: Fireworks,
};

// useLayoutEffect på serveren gir bare støy, og der trengs den ikke.
const useBeforePaint = typeof window === "undefined" ? useEffect : useLayoutEffect;

function GiftIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7C9 7 7 6 7 4.5S9.5 2.500 12 7c2.500-4.500 5-4 5-2.500S15 7 12 7z" />
    </svg>
  );
}

function BannerLink({
  banner,
  className,
  giftIcon,
}: {
  banner: BannerMessage;
  className: string;
  giftIcon?: ReactNode;
}) {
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
        {giftIcon}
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
  // Nummeret på meldingen som vises, eller null.
  const [shown, setShown] = useState(() => {
    if (typeof document === "undefined") return currentBanner(todayInNorway());
    // Under hydrering skal første tegning være lik den ferdigbygde siden.
    const built = document.querySelector("[data-banner]");
    return built ? Number(built.getAttribute("data-banner")) : null;
  });

  useBeforePaint(() => {
    const today = currentBanner(todayInNorway());
    const message = today === null ? undefined : messages[today];
    let closed = false;
    try {
      closed = !!message && sessionStorage.getItem(bannerKey(message)) === "lukket";
    } catch {
      // Nettleseren tillater ikke lagring: meldingen vises, og lukkingen gjelder bare nå.
    }
    setShown(closed ? null : today);
  }, []);

  const banner = shown === null ? undefined : messages[shown];
  if (!banner) return null;

  const style = styles[banner.stil] ?? styles.rolig;
  const Decoration = festive[banner.stil];
  const close = () => {
    setShown(null);
    try {
      sessionStorage.setItem(bannerKey(banner), "lukket");
    } catch {
      // Se over.
    }
  };

  const text = lang === "en" ? banner.tekst.engelsk : banner.tekst.norsk;
  const [, greeting, rest] = text.match(/^(.+?!)\s+(.+)$/) ?? [null, null, text];

  return (
    <aside data-banner={shown} aria-label={t.banner.label} className={`border-b ${style.strip}`}>
      {Decoration ? (
        <>
          <Decoration />
          <div className="mx-auto max-w-7xl px-12 pt-8 pb-3 text-center lg:px-24">
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              <p className="min-w-0 wrap-anywhere leading-snug">
                {greeting ? (
                  <span className="block font-display text-2xl text-[#f0d9a8] min-[59.375rem]:mr-3 min-[59.375rem]:inline min-[59.375rem]:text-[1.75rem]">
                    {greeting}
                  </span>
                ) : null}{" "}
                <span className="text-sm min-[59.375rem]:text-base">{rest}</span>
              </p>
              <BannerLink
                banner={banner}
                giftIcon={<GiftIcon />}
                className={`${style.link} inline-flex min-h-10 max-w-full items-center gap-2 rounded-full px-5 text-sm font-semibold`}
              />
            </div>
          </div>
          <CloseButton
            onClick={close}
            label={t.banner.close}
            className="absolute top-7 right-1 min-[59.375rem]:right-6"
          />
        </>
      ) : (
        <div className="mx-auto flex min-h-12 max-w-7xl items-center gap-3 px-5 py-1 lg:px-12">
          <p className="min-w-0 flex-1 wrap-anywhere text-sm leading-snug min-[59.375rem]:text-center min-[59.375rem]:text-base">
            {text}{" "}
            <BannerLink
              banner={banner}
              className={`${style.link} inline-block font-semibold underline underline-offset-4`}
            />
          </p>
          <CloseButton onClick={close} label={t.banner.close} className="-mr-3" />
        </div>
      )}
    </aside>
  );
}
