import { Link } from "react-router-dom";
import BookingLink from "@/components/booking/BookingLink";
import Banner from "@/components/ui/Banner";
import FaqList from "@/components/ui/FaqList";
import GiftCard from "@/components/ui/GiftCard";
import Photo from "@/components/ui/Photo";
import Reviews from "@/components/ui/Reviews";
import ScrollCue from "@/components/ui/ScrollCue";
import ServiceShowcase from "@/components/ui/ServiceShowcase";
import { photos } from "@/data/siteContent";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useI18n } from "@/i18n";

export default function HomePage() {
  const { t, path } = useI18n();
  usePageMeta("home");

  return (
    <>
      {/* Banneret og heroen fyller til sammen skjermen under toppen, med eller uten banner.
          På mobil og nettbrett trekkes også bestillingslinjen nederst fra. */}
      <div className="flex min-h-[calc(100svh_-_8.125rem_-_max(0.75rem,env(safe-area-inset-bottom)))] flex-col min-[950px]:min-h-[calc(100svh_-_4rem)]">
        <Banner />
        <section className="flex flex-1 flex-col min-[950px]:mx-auto min-[950px]:grid min-[950px]:w-full min-[950px]:max-w-7xl min-[950px]:grid-cols-[minmax(0,1fr)_min(46vw,42rem)] min-[950px]:items-center min-[950px]:gap-12 min-[950px]:px-12 min-[950px]:py-8">
          {/* Mobil og nettbrett: bildet blir ikke høyere enn 4:3, så vippene får plass.
              Resten av høyden går til teksten. */}
          <div className="relative flex max-h-[75vw] min-h-32 grow-[999] basis-0 flex-col min-[950px]:order-2 min-[950px]:grid min-[950px]:max-h-none min-[950px]:min-h-0 min-[950px]:grid-cols-2 min-[950px]:gap-1.5">
            {/* Mobil og nettbrett: bildet dimmes og går over i den mørke bakgrunnen, så teksten kan ligge over. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 -bottom-px z-10 h-20 bg-linear-to-t from-night to-transparent min-[950px]:hidden"
            />
            <div className="hidden overflow-hidden min-[950px]:col-span-2 min-[950px]:block">
              {/* Zoomer mot høyre øye, så vippene ytterst ikke havner utenfor. */}
              <Photo
                photo={photos.bothGrey}
                sizes="(min-width: 950px) 46vw, 1px"
                fetchPriority="high"
                className="hero-zoom h-auto w-full origin-[82%_55%]"
              />
            </div>
            <div className="hidden overflow-hidden min-[950px]:block">
              <Photo
                photo={photos.blueDense}
                sizes="(min-width: 950px) 23vw, 1px"
                loading="lazy"
                className="hero-zoom aspect-[8/5] w-full object-cover"
              />
            </div>
            {/* Ett øye fyller mobilskjermen bedre enn begge. */}
            <div className="relative flex-1 overflow-hidden">
              <Photo
                photo={photos.brownFull}
                sizes="(min-width: 950px) 23vw, 100vw"
                fetchPriority="high"
                className="hero-zoom absolute inset-0 h-full w-full object-cover min-[950px]:static min-[950px]:aspect-[8/5] min-[950px]:h-auto"
              />
            </div>
          </div>

          <div className="relative z-20 -mt-[clamp(0.75rem,4vw,1.5rem)] flex grow flex-col justify-center gap-4 px-5 py-4 min-[950px]:mt-0 min-[950px]:grow-0 min-[950px]:gap-6 min-[950px]:p-0">
            <h1 className="font-display text-[clamp(2.4rem,1.2rem+4.4vw,4.25rem)] leading-[1.06] min-[950px]:text-[clamp(3rem,0.5rem+5vw,5rem)]">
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
        <ScrollCue targetId="tjenester" label={t.home.scrollDown} />
      </div>

      {/* scroll-mt: toppen ligger fast over siden. */}
      <section id="tjenester" className="scroll-mt-16 bg-powder text-ink">
        <div className="mx-auto max-w-5xl px-5 py-14">
          <h2 className="heading mb-10">{t.home.whatToDo}</h2>
          <ServiceShowcase />
          <GiftCard />
        </div>
      </section>

      {/* Smalere enn seksjonen over, i samme bredde som spørsmålene nederst, så bildene ikke tar hele skjermen. */}
      <section className="mx-auto w-full max-w-3xl px-5 py-14">
        <h2 className="heading mb-6">{t.gallery.heading.join(" ")}</h2>
        {/* Andre bilder enn øverst på siden, i utsnitt som viser hele øyet. */}
        <div className="grid grid-cols-2 gap-1">
          <Photo
            photo={photos.brownAiry}
            sizes="(min-width: 768px) 364px, 100vw"
            loading="lazy"
            className="col-span-2 aspect-[3/2] w-full object-cover md:col-span-1"
          />
          <Photo
            photo={photos.brownWinged}
            sizes="(min-width: 768px) 364px, 1px"
            loading="lazy"
            className="hidden aspect-[3/2] w-full object-cover md:block"
          />
          <Photo
            photo={photos.bothBrown}
            sizes="(min-width: 768px) 728px, 100vw"
            loading="lazy"
            className="col-span-2 h-auto w-full"
          />
          <Photo
            photo={photos.naturalCurl}
            sizes="(min-width: 768px) 728px, 1px"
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
