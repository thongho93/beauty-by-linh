import { Link } from "react-router-dom";
import BookingLink from "@/components/booking/BookingLink";
import GiftCard from "@/components/ui/GiftCard";
import Photo from "@/components/ui/Photo";
import ServiceList from "@/components/ui/ServiceList";
import {
  featuredReviews,
  lowestNewSetPrice,
  moreReviews,
  photos,
  rating,
  type Review,
} from "@/data/siteContent";
import { pages } from "@/data/seo";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useReviewsUrl } from "@/hooks/useReviewsUrl";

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
  const reviewsUrl = useReviewsUrl();
  usePageMeta(pages.home);

  return (
    <>
      <section className="mx-auto flex max-w-7xl flex-col min-[950px]:flex-row min-[950px]:gap-12 min-[950px]:px-12 min-[950px]:py-8">
        <div className="min-[950px]:order-2 min-[950px]:grid min-[950px]:flex-[1.4] min-[950px]:grid-cols-2 min-[950px]:gap-1.5">
          <Photo
            photo={photos.brownWinged}
            sizes="(min-width: 950px) 58vw, 100vw"
            fetchPriority="high"
            className="h-[44svh] w-full object-cover object-[50%_55%] min-[950px]:col-span-2 min-[950px]:h-[min(48vh,420px)]"
          />
          {[photos.blueDense, photos.brownFull].map((photo) => (
            <Photo
              key={photo.src}
              photo={photo}
              sizes="(min-width: 950px) 29vw, 1px"
              loading="lazy"
              className="hidden h-[min(24vh,210px)] w-full object-cover min-[950px]:block"
            />
          ))}
        </div>

        <div className="flex flex-col justify-center gap-4 px-5 py-6 min-[950px]:flex-1 min-[950px]:gap-6 min-[950px]:p-0">
          <h1 className="font-display text-[clamp(2.4rem,1.2rem+4.4vw,4.25rem)] leading-[1.06]">
            Vipper formet etter øyet ditt
          </h1>
          <p className="max-w-md leading-relaxed text-mist min-[950px]:text-lg">
            Vippeextensions, vippeløft og farging hos Linh på Bryn i Oslo.
            <span className="hidden min-[950px]:inline"> Nytt sett fra {lowestNewSetPrice}.</span>
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <BookingLink className="btn-primary hidden min-[950px]:inline-flex">
              Se ledige timer
            </BookingLink>
            <a
              href={reviewsUrl}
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
          <GiftCard />
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-14">
        <h2 className="heading mb-6">Fra stolen hos Linh</h2>
        {/* Andre bilder enn øverst på siden, i utsnitt som viser hele øyet. */}
        <div className="grid grid-cols-2 gap-1 md:grid-cols-4">
          <div className="relative col-span-2 md:row-span-2">
            <Photo
              photo={photos.brownAiry}
              sizes="(min-width: 768px) 500px, 100vw"
              loading="lazy"
              className="aspect-square w-full object-cover md:absolute md:inset-0 md:aspect-auto md:h-full"
            />
          </div>
          <Photo
            photo={photos.naturalCurl}
            sizes="(min-width: 768px) 500px, 100vw"
            loading="lazy"
            className="col-span-2 aspect-video w-full object-cover"
          />
          <Photo
            photo={photos.naturalDark}
            sizes="(min-width: 768px) 500px, 1px"
            loading="lazy"
            className="col-span-2 hidden aspect-video w-full object-cover md:block"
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
        <a href={reviewsUrl} target="_blank" rel="noopener noreferrer" className="text-link">
          Les alle på Timma
        </a>
      </section>
    </>
  );
}
