import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import BookingLink from "@/components/booking/BookingLink";
import Clip from "@/components/ui/Clip";
import Photo from "@/components/ui/Photo";
import { galleryItems, type GalleryItem } from "@/data/gallery";
import { business } from "@/data/siteContent";
import { useEdgeFade } from "@/hooks/useEdgeFade";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useI18n } from "@/i18n";

type Filter = { key: string; shows: (item: GalleryItem) => boolean };

const styleKeys = ["klassisk", "pluss", "volum", "mix", "mega"] as const;

const allFilters: Filter[] = [
  { key: "alle", shows: () => true },
  { key: "extensions", shows: (item) => !item.loft },
  { key: "loft", shows: (item) => item.loft },
  ...styleKeys.map((key) => ({ key, shows: (item: GalleryItem) => item.style === key })),
];

// Et filter uten bilder vises ikke.
const filters = allFilters.filter((filter) => galleryItems.some(filter.shows));

/**
 * Studioet: ett bilde stort om gangen, og alle de andre som små utsnitt ved siden av
 * (laptop) eller under (mobil og nettbrett).
 */
export default function Galleri() {
  const { t, lang } = useI18n();
  const [filter, setFilter] = useState(filters[0]);
  const [index, setIndex] = useState(0);
  const items = galleryItems.filter(filter.shows);
  const current = items[index];
  const treatment = current.style
    ? t.styles[current.style].name
    : current.loft
      ? t.gallery.filters.loft
      : t.gallery.filters.extensions;
  const filterName = (key: string) =>
    key in t.gallery.filters
      ? t.gallery.filters[key as keyof typeof t.gallery.filters]
      : t.styles[key as (typeof styleKeys)[number]].name;
  const describe = (item: GalleryItem) =>
    item.alt[lang] || t.gallery.describe(t.gallery.eyes[item.eyes], item.loft);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const strip = useRef<HTMLUListElement>(null);
  const filterRow = useEdgeFade<HTMLDivElement>(lang);

  usePageMeta("galleri");

  const step = (delta: number) => {
    const next = (index + delta + items.length) % items.length;
    setIndex(next);
    return next;
  };

  // Holder den valgte miniatyren midt i raden på mobil. På laptop er det ingenting å rulle.
  useEffect(() => {
    const list = strip.current;
    const thumb = list?.children[index] as HTMLElement | undefined;
    if (!list || !thumb) return;
    list.scrollTo({
      left: thumb.offsetLeft - (list.clientWidth - thumb.offsetWidth) / 2,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [index, filter, reducedMotion]);

  // Piltastene blar. Står man på en miniatyr, følger markeringen med.
  const handleKeyDown = (event: KeyboardEvent) => {
    const delta = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!delta || event.altKey || event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    const next = step(delta);
    if (strip.current?.contains(event.target as Node)) {
      strip.current.children[next].querySelector("button")?.focus({ preventScroll: true });
    }
  };

  // Sveip til siden blar. To fingre (zoom) og loddrette bevegelser gjør ingenting.
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const handleTouchStart = ({ touches }: TouchEvent) => {
    touchStart.current =
      touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
  };
  const handleTouchEnd = ({ changedTouches }: TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const dx = changedTouches[0].clientX - start.x;
    const dy = changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
  };

  return (
    // Laptop: fyller skjermen under toppen. Luften øverst regnes ut fra skjermhøyden, ikke
    // innholdet, så overskriften og filtrene ikke hopper når et filter gir færre bilder.
    <section
      onKeyDown={handleKeyDown}
      className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] min-[59.375rem]:max-w-7xl gap-y-3 px-5 py-4 min-[59.375rem]:grid-cols-[auto_minmax(0,27.5rem)] min-[59.375rem]:grid-rows-[auto_1fr] min-[59.375rem]:justify-center min-[59.375rem]:gap-x-10 min-[59.375rem]:gap-y-6 min-[59.375rem]:min-h-[calc(100svh_-_4rem)] min-[59.375rem]:pt-[max(1.5rem,calc((100svh_-_44rem)/2))] min-[59.375rem]:pb-6"
    >
      <div className="min-[59.375rem]:col-start-2 min-[59.375rem]:row-start-1">
        <h1 className="heading text-[1.75rem] min-[59.375rem]:text-[3.25rem]">
          {t.gallery.heading[0]} <br className="hidden min-[59.375rem]:inline" />
          {t.gallery.heading[1]}
        </h1>
        {/* På mobil rulles filtrene sidelengs. Kanten tones ut når det er flere å se. */}
        <div
          ref={filterRow}
          className="-mx-5 mt-1 flex scroll-px-10 gap-6 overflow-x-auto [mask-image:linear-gradient(to_right,transparent,black_var(--fade-left,0px),black_calc(100%-var(--fade-right,0px)),transparent)] px-5 [scrollbar-width:none] min-[59.375rem]:mx-0 min-[59.375rem]:mt-3 min-[59.375rem]:flex-wrap min-[59.375rem]:gap-x-6 min-[59.375rem]:overflow-visible min-[59.375rem]:px-0"
        >
          {filters.map((option) => (
            <button
              key={option.key}
              type="button"
              aria-pressed={option.key === filter.key}
              onClick={() => {
                setFilter(option);
                setIndex(0);
              }}
              className="group min-h-11 min-w-6 shrink-0 text-sm whitespace-nowrap text-mist hover:text-ivory aria-pressed:text-ivory"
            >
              <span className="border-b border-transparent pb-1.5 group-aria-pressed:border-rose">
                {filterName(option.key)}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Alle ligger i siden (for søk og skjermlesere), men bare det valgte vises. */}
      <ul
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="-mx-5 h-[clamp(14rem,100svh-23.5rem,80vw)] md:max-[59.375rem]:mx-auto md:max-[59.375rem]:aspect-[4/3] md:max-[59.375rem]:h-[min(50svh,34rem)] min-[59.375rem]:col-start-1 min-[59.375rem]:row-span-2 min-[59.375rem]:row-start-1 min-[59.375rem]:mx-0 min-[59.375rem]:aspect-[4/3] min-[59.375rem]:h-auto min-[59.375rem]:w-[min(48rem,max(52vw,100vw-33rem),(100svh-9rem)*1.33)] min-[59.375rem]:min-w-96 min-[59.375rem]:self-start"
      >
        {items.map((item, i) => {
          const fit = item.height > item.width ? "object-cover" : "object-contain";
          const near = Math.abs(i - index) <= 1 || Math.abs(i - index) === items.length - 1;
          return (
            // Klipp midtstilles i egen høyde, så spillknappen havner på selve videoen.
            <li
              key={item.src}
              hidden={i !== index}
              className="studio-fade flex h-full flex-col justify-center"
            >
              {item.video ? (
                <Clip
                  clip={{ ...item, alt: describe(item) }}
                  wrapperClassName="flex min-h-0 flex-col"
                  className="min-h-0 w-full object-contain"
                />
              ) : (
                <Photo
                  photo={{ ...item, alt: describe(item) }}
                  sizes="(min-width: 59.375rem) 768px, 100vw"
                  loading={near ? "eager" : "lazy"}
                  className={`h-full w-full ${fit}`}
                />
              )}
            </li>
          );
        })}
      </ul>

      <div className="min-w-0 min-[59.375rem]:col-start-2 min-[59.375rem]:row-start-2">
        <div
          aria-live="polite"
          className="flex items-baseline justify-between gap-4 min-[59.375rem]:block"
        >
          <p className="font-display text-2xl min-[59.375rem]:text-[1.75rem]">
            {t.gallery.eyes[current.eyes]}
          </p>
          <p className="text-sm text-mist">
            {current.video ? t.gallery.video(treatment) : treatment}
          </p>
        </div>

        <ul
          ref={strip}
          aria-label={t.gallery.choose}
          className="relative -mx-5 mt-2 flex gap-1.5 overflow-x-auto px-5 py-1 [scrollbar-width:none] min-[59.375rem]:mx-0 min-[59.375rem]:mt-5 min-[59.375rem]:grid min-[59.375rem]:grid-cols-[repeat(auto-fill,minmax(3.25rem,1fr))] min-[59.375rem]:overflow-visible min-[59.375rem]:p-0"
        >
          {items.map((item, i) => (
            <li key={item.src} className="shrink-0">
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-current={i === index ? "true" : undefined}
                aria-label={describe(item)}
                className="relative block w-16 border border-transparent p-0.5 opacity-75 transition-[opacity,border-color] hover:opacity-100 focus-visible:opacity-100 aria-current:border-rose aria-current:opacity-100 min-[59.375rem]:w-full"
              >
                <img
                  src={item.thumb}
                  alt=""
                  width={160}
                  height={160}
                  loading="lazy"
                  className="aspect-square w-full object-cover"
                />
                {item.video ? (
                  <span className="absolute right-1 bottom-1 flex h-5 w-5 items-center justify-center rounded-full bg-night/70">
                    <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                      <path d="M7 4l14 8-14 8z" />
                    </svg>
                  </span>
                ) : null}
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 min-[59.375rem]:mt-6">
          {/* Mobil og nettbrett har allerede bestillingslinjen nederst. */}
          <BookingLink className="btn-primary hidden min-[59.375rem]:inline-flex">
            {t.common.book}
          </BookingLink>
          <a
            href={business.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            {t.common.instagram}
          </a>
        </div>
      </div>
    </section>
  );
}
