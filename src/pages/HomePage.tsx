import { Link } from "react-router-dom";
import BookingLink from "@/components/booking/BookingLink";
import ServiceList from "@/components/ui/ServiceList";
import {
  business,
  featuredReviews,
  lowestNewSetPrice,
  moreReviews,
  rating,
  type Review,
} from "@/data/siteContent";
import { usePageMeta } from "@/hooks/usePageMeta";

function Stars() {
  return (
    <svg width="88" height="16" viewBox="0 0 90 16" className="fill-rose" aria-hidden="true">
      {[0, 18, 36, 54, 72].map((x) => (
        <path
          key={x}
          transform={`translate(${x})`}
          d="M8 1l2 4.6 5 .5-3.8 3.3 1.1 4.9L8 11.7l-4.3 2.6 1.1-4.9L1 6.1l5-.5z"
        />
      ))}
    </svg>
  );
}

function Quote({ review }: { review: Review }) {
  return (
    <figure className="flex flex-col gap-2 border-t border-line pt-6">
      <blockquote className="font-display text-xl leading-normal">«{review.text}»</blockquote>
      <figcaption className="text-sm text-mist">
        {review.name}, {review.service}
      </figcaption>
    </figure>
  );
}

export default function HomePage() {
  usePageMeta(
    "Lashes by Linh | Vippeextensions i Oslo",
    "Vippeextensions, vippeløft og farging hos Linh på Fyrstikkbakken 14C i Oslo. Se priser og bestill time.",
  );

  return (
    <>
      <section className="mx-auto flex max-w-7xl flex-col min-[950px]:flex-row min-[950px]:gap-12 min-[950px]:px-12 min-[950px]:py-8">
        <div className="min-[950px]:order-2 min-[950px]:grid min-[950px]:flex-[1.4] min-[950px]:grid-cols-2 min-[950px]:gap-1.5">
          <img
            src="/img/instagram/1.jpg"
            alt="Nærbilde av øye med vippeextensions satt av Linh"
            width={1300}
            height={1380}
            fetchPriority="high"
            className="h-[44svh] w-full object-cover object-[50%_55%] min-[950px]:col-span-2 min-[950px]:h-[min(48vh,420px)]"
          />
          {["/img/instagram/2.jpg", "/img/instagram/3.jpg"].map((src) => (
            <img
              key={src}
              src={src}
              alt="Vippearbeid av Linh"
              width={1300}
              height={1400}
              className="hidden h-[min(24vh,210px)] w-full object-cover min-[950px]:block"
            />
          ))}
        </div>

        <div className="flex flex-col justify-center gap-4 px-5 py-6 min-[950px]:flex-1 min-[950px]:gap-6 min-[950px]:p-0">
          <h1 className="font-display text-[clamp(2.4rem,1.2rem+4.4vw,4.25rem)] leading-[1.06]">
            Vipper formet etter øyet ditt
          </h1>
          <p className="max-w-md leading-relaxed text-mist min-[950px]:text-lg">
            Vippeextensions, løft og farging hos Linh på Fyrstikkbakken i Oslo.
            <span className="hidden min-[950px]:inline"> Nytt sett fra {lowestNewSetPrice}.</span>
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <BookingLink className="btn-primary hidden min-[950px]:inline-flex">
              Se ledige timer
            </BookingLink>
            <a
              href={business.timmaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 flex-wrap items-center gap-2"
            >
              <Stars />
              <span>
                <strong>{rating.score}</strong> fra {rating.count} omtaler på Timma
              </span>
            </a>
          </div>
        </div>
      </section>

      <section className="bg-powder text-ink">
        <div className="mx-auto max-w-3xl px-5 py-14">
          <h2 className="heading mb-6">Hva vil du gjøre?</h2>
          <ServiceList />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-14">
        <h2 className="heading mb-6">Fra stolen hos Linh</h2>
        <div className="grid grid-cols-2 gap-1 md:grid-cols-4">
          <img
            src="/img/instagram/2.jpg"
            alt="Vippearbeid av Linh"
            width={1300}
            height={1426}
            loading="lazy"
            className="col-span-2 h-60 w-full object-cover md:row-span-2 md:h-full"
          />
          {["/img/instagram/4.jpg", "/img/lashes-by-linh-1.jpg"].map((src) => (
            <img
              key={src}
              src={src}
              alt="Vippearbeid av Linh"
              width={1300}
              height={1300}
              loading="lazy"
              className="h-44 w-full object-cover md:h-60"
            />
          ))}
          <img
            src="/img/instagram/6.jpg"
            alt="Vippearbeid av Linh"
            width={1300}
            height={805}
            loading="lazy"
            className="hidden h-60 w-full object-cover md:col-span-2 md:block"
          />
        </div>
        <Link to="/galleri" className="text-link mt-3">
          Se alle bildene
        </Link>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-14">
        <h2 className="heading mb-6">
          {rating.score} av {rating.count} omtaler
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {featuredReviews.map((review) => (
            <Quote key={review.name} review={review} />
          ))}
        </div>
        <details className="mt-6">
          <summary className="text-link">Vis flere omtaler</summary>
          <div className="grid gap-6 pt-4 md:grid-cols-3">
            {moreReviews.map((review) => (
              <Quote key={review.text} review={review} />
            ))}
          </div>
        </details>
        <a href={business.timmaUrl} target="_blank" rel="noopener noreferrer" className="text-link">
          Les alle på Timma
        </a>
      </section>
    </>
  );
}
