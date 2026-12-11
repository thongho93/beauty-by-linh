import { useRef } from "react";
import Stars from "@/components/ui/Stars";
import { expectations, ratingCount, ratingScore, reviews } from "@/data/siteContent";
import { useReviewsUrl } from "@/hooks/useReviewsUrl";
import { useI18n } from "@/i18n";

function Source({ name, service }: { name: string; service: string }) {
  return (
    <figcaption className="text-sm">
      <strong>{name}</strong>, {service}
    </figcaption>
  );
}

/** Sidelengs rad: man sveiper på mobil og bruker pilene med mus. */
function ReviewRow() {
  const { t } = useI18n();
  const list = useRef<HTMLUListElement>(null);
  const scroll = (direction: 1 | -1) =>
    list.current?.scrollBy({ left: direction * list.current.clientWidth * 0.8 });

  return (
    <div className="mt-8 md:mt-12">
      <ul
        ref={list}
        tabIndex={0}
        aria-label={t.reviews.more}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-2 motion-reduce:scroll-auto"
      >
        {reviews.map(({ id, name }) => (
          <li key={id} className="flex w-[82%] shrink-0 snap-start sm:w-80">
            <figure className="flex flex-1 flex-col justify-between gap-5 rounded-2xl bg-powder-raised p-6 text-ink">
              <blockquote className="leading-relaxed">
                {t.reviews.quote(t.reviews.list[id].text)}
              </blockquote>
              <Source name={name} service={t.reviews.list[id].service} />
            </figure>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-between gap-4">
        <AllReviewsLink />
        <div className="hidden gap-2 sm:flex">
          {([-1, 1] as const).map((direction) => (
            <button
              key={direction}
              type="button"
              aria-label={direction < 0 ? t.reviews.previous : t.reviews.next}
              onClick={() => scroll(direction)}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-rose-ink hover:bg-powder-raised"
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
    </div>
  );
}

function AllReviewsLink() {
  const { t } = useI18n();
  const reviewsUrl = useReviewsUrl();
  return (
    <a href={reviewsUrl} target="_blank" rel="noopener noreferrer" className="text-link">
      {t.reviews.all}
    </a>
  );
}

export default function Reviews() {
  const { t, timmaLanguage } = useI18n();
  const reviewsUrl = useReviewsUrl();
  const [count, source] = t.reviews.count(ratingCount);

  return (
    <section aria-labelledby="omtaler" className="bg-rose text-rose-ink">
      <div className="mx-auto max-w-6xl px-5 py-12 md:py-20 lg:px-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <h2
            id="omtaler"
            className="font-display text-[clamp(2.5rem,1.4rem+3.8vw,4.5rem)] leading-[1.06] md:max-w-md"
          >
            {t.reviews.heading}
          </h2>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-6 md:justify-start md:gap-x-10">
            <a
              href={reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-start gap-3 md:flex-row md:items-center md:gap-5"
            >
              <span className="font-display text-[clamp(5.5rem,3rem+9vw,10rem)] leading-[0.8]">
                {ratingScore[timmaLanguage]}
              </span>
              <span className="flex flex-col gap-2 text-lg leading-tight">
                <Stars className="h-6 w-[135px] fill-rose-ink" />
                <span>
                  {count}
                  <br />
                  {source}
                </span>
              </span>
            </a>
            <div className="flex items-center gap-4 md:gap-6">
              <img
                src="/img/timma-2025.webp"
                alt={t.reviews.badge2025}
                width={297}
                height={398}
                loading="lazy"
                className="h-32 w-auto md:h-40"
              />
              <img
                src="/img/timma-2026.webp"
                alt={t.reviews.badge}
                width={300}
                height={398}
                loading="lazy"
                className="h-32 w-auto md:h-40"
              />
            </div>
          </div>
        </div>

        {t.reviews.translated ? <p className="mt-6 text-sm">{t.reviews.translated}</p> : null}

        <ul className="mt-8 grid gap-6 md:mt-12 md:grid-cols-3 md:gap-8">
          {expectations.map(({ id, name }) => {
            const { title, service, text } = t.reviews.expectations[id];
            return (
              <li key={id} className="border-t border-rose-ink pt-4 md:pt-5">
                <h3 className="text-lg font-semibold">{title}</h3>
                <figure className="mt-3 flex flex-col gap-3">
                  <blockquote className="font-display text-xl leading-snug md:text-2xl">
                    {t.reviews.quote(text)}
                  </blockquote>
                  <Source name={name} service={service} />
                </figure>
              </li>
            );
          })}
        </ul>

        <ReviewRow />
      </div>
    </section>
  );
}
