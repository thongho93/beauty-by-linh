import { Link } from "react-router-dom";
import BookingLink from "@/components/booking/BookingLink";
import Banner from "@/components/ui/Banner";
import FaqList from "@/components/ui/FaqList";
import GiftCard from "@/components/ui/GiftCard";
import Photo from "@/components/ui/Photo";
import Reviews from "@/components/ui/Reviews";
import ServiceList from "@/components/ui/ServiceList";
import { photos } from "@/data/siteContent";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useI18n } from "@/i18n";

export default function HomePage() {
  const { t, path } = useI18n();
  usePageMeta("home");

  return (
    <>
      <Banner />
      <section className="mx-auto flex max-w-7xl flex-col min-[950px]:flex-row min-[950px]:gap-12 min-[950px]:px-12 min-[950px]:py-8">
        <div className="relative min-[950px]:order-2 min-[950px]:grid min-[950px]:flex-[1.4] min-[950px]:grid-cols-2 min-[950px]:gap-1.5">
          {/* Mobil og nettbrett: bildet dimmes og går over i den mørke bakgrunnen, så teksten kan ligge over. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 bg-linear-to-t from-night from-8% via-night/35 via-50% to-night/10 min-[950px]:hidden"
          />
          <Photo
            photo={photos.bothGrey}
            sizes="(min-width: 950px) 58vw, 100vw"
            fetchPriority="high"
            className="aspect-[4/3] w-full object-cover min-[950px]:col-span-2 min-[950px]:aspect-auto min-[950px]:h-[min(48vh,420px)]"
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

        <div className="relative z-20 -mt-[clamp(4rem,20vw,8rem)] flex flex-col justify-center gap-4 px-5 pt-0 pb-8 min-[950px]:mt-0 min-[950px]:flex-1 min-[950px]:gap-6 min-[950px]:p-0">
          <h1 className="font-display text-[clamp(2.4rem,1.2rem+4.4vw,4.25rem)] leading-[1.06]">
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

      {/* Mobil og nettbrett: behandlingene, resultatene og til slutt omtalene. Laptop: omtalene først. */}
      <div className="flex flex-col">
        <section className="bg-powder text-ink">
          <div className="mx-auto max-w-3xl px-5 py-14">
            <h2 className="heading mb-6">{t.home.whatToDo}</h2>
            <ServiceList />
            <GiftCard />
          </div>
        </section>

        <section className="mx-auto w-full max-w-5xl px-5 py-14">
          <h2 className="heading mb-6">{t.gallery.heading.join(" ")}</h2>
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
              photo={photos.bothBrown}
              sizes="(min-width: 768px) 500px, 100vw"
              loading="lazy"
              className="col-span-2 aspect-video w-full object-cover"
            />
            <Photo
              photo={photos.naturalCurl}
              sizes="(min-width: 768px) 500px, 1px"
              loading="lazy"
              className="col-span-2 hidden aspect-video w-full object-cover md:block"
            />
          </div>
          <Link to={path("galleri")} className="text-link mt-3">
            {t.home.allMedia}
          </Link>
        </section>

        <div className="order-last min-[950px]:order-first">
          <Reviews />
        </div>
      </div>
      <FaqList items={t.homeFaq.faqs} />
    </>
  );
}
