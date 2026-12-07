import { giftCard } from "@/data/siteContent";

export default function GiftCard() {
  return (
    <div className="mt-8 flex flex-col items-start gap-4 rounded-2xl bg-powder-raised p-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h3 className="text-xl font-semibold">Gavekort</h3>
        <p className="mt-1 max-w-sm leading-snug text-ink-soft">{giftCard.text}</p>
      </div>
      <a
        href={giftCard.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-12 shrink-0 items-center rounded-full bg-ink px-7 font-semibold text-ivory"
      >
        Kjøp gavekort
      </a>
    </div>
  );
}
