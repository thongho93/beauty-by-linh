import { Link } from "react-router-dom";
import BookingLink from "@/components/booking/BookingLink";
import Banner from "@/components/ui/Banner";
import FaqList from "@/components/ui/FaqList";
import GiftCard from "@/components/ui/GiftCard";
import Photo from "@/components/ui/Photo";
import Reviews from "@/components/ui/Reviews";
import ServiceShowcase from "@/components/ui/ServiceShowcase";
import { photos } from "@/data/siteContent";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useI18n } from "@/i18n";

export default function HomePage() {
  const { t, path } = useI18n();
  usePageMeta("home");

  return (
    <>
      <Banner />
      {/* Laptop: bildene går helt ut til høyre kant, og bredden følger skjermhøyden så nesten hele heroen synes. */}
      <section className="flex flex-col min-[950px]:grid min-[950px]:grid-cols-[minmax(0,1fr)_min(56vw,calc((100svh_-_11rem)/0.68))] min-[950px]:items-center min-[950px]:gap-8 min-[950px]:py-3.5 min-[1200px]:grid-cols-[minmax(0,1fr)_min(60vw,66rem,calc((100svh_-_11rem)/0.68))]">
        <div className="relative min-[950px]:order-2 min-[950px]:grid min-[950px]:grid-cols-2 min-[950px]:gap-1.5">
          {/* Mobil og nettbrett: bildet dimmes og går over i den mørke bakgrunnen, så teksten kan ligge over. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 bg-linear-to-t from-night from-8% via-night/35 via-50% to-night/10 min-[950px]:hidden"
          />
          <div className="hidden overflow-hidden min-[950px]:col-span-2 min-[950px]:block">
            {/* Zoomer mot høyre øye, så vippene ytterst ikke havner utenfor. */}
            <Photo
              photo={photos.bothGrey}
              sizes="(min-width: 950px) 60vw, 1px"
              fetchPriority="high"
              className="hero-zoom h-auto w-full origin-[82%_55%]"
            />
          </div>
          <div className="hidden overflow-hidden min-[950px]:block">
            <Photo
              photo={photos.blueDense}
              sizes="(min-width: 950px) 30vw, 1px"
              loading="lazy"
              className="hero-zoom aspect-[8/5] w-full object-cover"
            />
          </div>
          {/* Ett øye fyller mobilskjermen bedre enn begge. */}
          <div className="overflow-hidden">
            <Photo
              photo={photos.brownFull}
              sizes="(min-width: 950px) 30vw, 100vw"
              fetchPriority="high"
              className="hero-zoom aspect-[4/3] w-full object-cover min-[950px]:aspect-[8/5]"
            />
          </div>
        </div>

        <div className="relative z-20 -mt-[clamp(0.75rem,4vw,1.5rem)] flex flex-col justify-center gap-4 px-5 pt-0 pb-8 min-[950px]:mt-0 min-[950px]:gap-6 min-[950px]:py-0 min-[950px]:pr-0 min-[950px]:pl-[max(3rem,calc((100vw_-_80rem)/2_+_3rem))]">
          <h1 className="font-display text-[clamp(2.4rem,1.2rem+4.4vw,4.25rem)] leading-[1.06] min-[950px]:text-[clamp(2.75rem,0.5rem+4.6vw,4.5rem)]">
            {t.home.heading}
          </h1>
          <p className="max-w-md leading-relaxed text-mist min-[950px]:text-lg">
            {t.home.intro}
            <span className="hidden min-[950px]:inline"> {t.home.newSetFrom}</span>
          </p>
          <BookingLink className="btn-primary hidden self-start min-[950px]:inline-flex">
            {t.common.book}
          </BookingLink>
        </div>
      </section>

      <section className="bg-powder text-ink">
        <div className="mx-auto max-w-5xl px-5 py-14">
          <h2 className="heading mb-10">{t.home.whatToDo}</h2>
          <ServiceShowcase />
          <GiftCard />
        </div>
      </section>

      <section className="mx-auto w-full max-w-5xl px-5 py-14">
        <h2 className="heading mb-6">{t.gallery.heading.join(" ")}</h2>
        {/* Andre bilder enn øverst på siden, i utsnitt som viser hele øyet. */}
        <div className="grid grid-cols-2 gap-1">
          <Photo
            photo={photos.brownAiry}
            sizes="(min-width: 768px) 500px, 100vw"
            loading="lazy"
            className="col-span-2 aspect-[3/2] w-full object-cover md:col-span-1"
          />
          <Photo
            photo={photos.brownWinged}
            sizes="(min-width: 768px) 500px, 1px"
            loading="lazy"
            className="hidden aspect-[3/2] w-full object-cover md:block"
          />
          <Photo
            photo={photos.bothBrown}
            sizes="(min-width: 768px) 1000px, 100vw"
            loading="lazy"
            className="col-span-2 h-auto w-full"
          />
          <Photo
            photo={photos.naturalCurl}
            sizes="(min-width: 768px) 1000px, 1px"
            loading="lazy"
            className="col-span-2 hidden h-auto w-full md:block"
          />
        </div>
        <Link to={path("galleri")} className="text-link mt-3">
          {t.home.allMedia}
        </Link>
      </section>

      <Reviews />
      <FaqList items={t.homeFaq.faqs} />
    </>
  );
}
