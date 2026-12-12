import { useRef } from "react";
import Stars from "@/components/ui/Stars";
import { expectations, googleReviews, ratingCount, ratingScore, reviews } from "@/data/siteContent";
import { useReviewsUrl } from "@/hooks/useReviewsUrl";
import { useI18n } from "@/i18n";

type Card = {
  id: string;
  name: string;
  title: string | null;
  service: string | null;
  text: string;
  source: "Timma" | "Google";
};

/** Google-sitatene flettes inn mellom dem fra Timma, så begge synes med en gang. */
function interleave(first: Card[], second: Card[]) {
  const length = Math.max(first.length, second.length);
  return Array.from({ length }, (_, i) => [first[i], second[i]])
    .flat()
    .filter(Boolean);
}

/** Sidelengs rad: man sveiper på mobil og bruker pilene med mus. */
function ReviewRow() {
  const { t, timmaLanguage } = useI18n();
  const timma: Card[] = [
    ...expectations.map(({ id, name }) => ({
      id,
      name,
      source: "Timma" as const,
      ...t.reviews.expectations[id],
    })),
    ...reviews.map(({ id, name }) => ({
      id,
      name,
      title: null,
      source: "Timma" as const,
      ...t.reviews.list[id],
    })),
  ];
  const google: Card[] = googleReviews.quotes.map((quote, index) => ({
    id: `google-${index}`,
    name: quote.navn,
    title: null,
    service: null,
    text: timmaLanguage === "en" ? quote.engelsk : quote.norsk,
    source: "Google",
  }));
  const cards = interleave(timma, googleReviews.count > 0 ? google : []);
  const list = useRef<HTMLUListElement>(null);
  const scroll = (direction: 1 | -1) =>
    list.current?.scrollBy({ left: direction * list.current.clientWidth * 0.8 });

  return (
    <div className="mt-6 md:mt-8">
      <ul
        ref={list}
        tabIndex={0}
        aria-label={t.reviews.more}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-2 motion-reduce:scroll-auto"
      >
        {cards.map(({ id, name, title, service, text, source }) => (
          <li key={id} className="flex w-[82%] shrink-0 snap-start sm:w-80">
            <figure className="flex flex-1 flex-col gap-3 rounded-2xl bg-powder-raised p-5 text-ink">
              {title ? <h3 className="font-semibold">{title}</h3> : null}
              <blockquote className="text-[0.95rem] leading-relaxed">
                {t.reviews.quote(text)}
              </blockquote>
              <figcaption className="mt-auto flex items-end justify-between gap-3 text-sm">
                <span>
                  <strong>{name}</strong>
                  {service ? `, ${service}` : null}
                </span>
                <span className="shrink-0 rounded-full border border-powder-line px-2.5 py-0.5 text-xs">
                  {source}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className="mt-3 hidden justify-end gap-2 sm:flex">
        {([-1, 1] as const).map((direction) => (
          <button
            key={direction}
            type="button"
            aria-label={direction < 0 ? t.reviews.previous : t.reviews.next}
            onClick={() => scroll(direction)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-rose-ink hover:bg-powder-raised"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <path d={direction < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}

/** Karakterene er også lenkene til alle omtalene hos kilden. */
function AllReviewsLinks() {
  const { t, timmaLanguage } = useI18n();
  const reviewsUrl = useReviewsUrl();
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:gap-6">
      <Rating
        href={reviewsUrl}
        score={ratingScore[timmaLanguage]}
        label={t.reviews.all(ratingCount)}
      />
      {googleReviews.count > 0 ? (
        <Rating
          href={googleReviews.url}
          score={googleReviews.score[timmaLanguage]}
          label={t.reviews.allGoogle(googleReviews.count)}
        />
      ) : null}
    </div>
  );
}

/** Snittet stort, med stjerner og lenketeksten ved siden av. */
function Rating({ href, score, label }: { href: string; score: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex min-w-0 items-center gap-2"
    >
      <span className="font-display text-3xl leading-none">{score}</span>
      <span className="flex min-w-0 flex-col gap-1 leading-tight">
        <Stars className="h-4 w-[90px] fill-rose-ink" />
        <span className="text-sm underline underline-offset-4">{label}</span>
      </span>
    </a>
  );
}

export default function Reviews() {
  const { t } = useI18n();

  return (
    <section aria-labelledby="omtaler" className="bg-rose text-rose-ink">
      <div className="mx-auto max-w-6xl px-5 py-8 md:py-10 lg:px-12">
        {/* Fra laptop står overskrift, karakterer og merker på én linje. */}
        <div className="flex flex-col gap-5 min-[59.375rem]:flex-row min-[59.375rem]:items-center min-[59.375rem]:justify-between min-[59.375rem]:gap-6">
          <div className="min-w-0">
            <h2
              id="omtaler"
              className="font-display text-[clamp(2rem,1.5rem+1.8vw,2.75rem)] leading-[1.1] min-[59.375rem]:text-[2.125rem] min-[59.375rem]:whitespace-nowrap min-[80rem]:text-[2.5rem]"
            >
              {t.reviews.heading}
            </h2>
            <p className="mt-1 max-w-md text-sm leading-snug">{t.reviews.intro}</p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 min-[59.375rem]:shrink-0 min-[59.375rem]:flex-nowrap min-[59.375rem]:gap-6">
            <AllReviewsLinks />
            <div className="flex items-center gap-2 md:gap-3">
              <img
                src="/img/timma-2025.webp"
                alt={t.reviews.badge2025}
                width={297}
                height={398}
                loading="lazy"
                className="h-18 w-auto md:h-22"
              />
              <img
                src="/img/timma-2026.webp"
                alt={t.reviews.badge}
                width={300}
                height={398}
                loading="lazy"
                className="h-18 w-auto md:h-22"
              />
            </div>
          </div>
        </div>

        {t.reviews.translated ? <p className="mt-3 text-sm">{t.reviews.translated}</p> : null}

        <ReviewRow />
      </div>
    </section>
  );
}
