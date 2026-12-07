import { giftCard } from "@/data/siteContent";

/** Mørk flate så gavekortet skiller seg fra prisene og infoen rundt. */
export default function GiftCard({ heading: Heading = "h3" }: { heading?: "h2" | "h3" }) {
  return (
    <div className="mt-8 flex flex-col items-start gap-5 rounded-2xl bg-ink p-6 text-ivory sm:flex-row sm:items-center sm:justify-between sm:p-8">
      <div>
        <Heading className="font-display text-3xl">Gavekort</Heading>
        <p className="mt-2 max-w-sm leading-snug text-mist">{giftCard.text}</p>
      </div>
      <a
        href={giftCard.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-12 shrink-0 items-center rounded-full bg-ivory px-7 font-semibold text-ink"
      >
        Kjøp gavekort
      </a>
    </div>
  );
}
