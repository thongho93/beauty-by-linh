import { timma } from "@/data/siteContent";
import { useI18n } from "@/i18n";

/** Mørk flate så gavekortet skiller seg fra prisene og infoen rundt. */
export default function GiftCard({ heading: Heading = "h3" }: { heading?: "h2" | "h3" }) {
  const { t, timmaLanguage } = useI18n();

  return (
    <div className="mt-8 flex flex-col items-start gap-5 rounded-2xl bg-ink p-6 text-ivory sm:mx-auto sm:w-fit sm:flex-row sm:items-center sm:gap-12 sm:p-8">
      <div>
        <Heading className="font-display text-3xl">{t.giftCard.heading}</Heading>
        <p className="mt-2 max-w-sm leading-snug text-mist">{t.giftCard.text}</p>
      </div>
      <a
        href={timma[timmaLanguage].giftCard}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-12 shrink-0 items-center rounded-full bg-ivory px-7 font-semibold text-ink"
      >
        {t.giftCard.buy}
      </a>
    </div>
  );
}
