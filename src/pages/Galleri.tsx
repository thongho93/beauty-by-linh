import { useRef, useState, type CSSProperties, type TouchEvent } from "react";
import Clip from "@/components/ui/Clip";
import CloseButton from "@/components/ui/CloseButton";
import Modal from "@/components/ui/Modal";
import Photo from "@/components/ui/Photo";
import { pages } from "@/data/seo";
import { galleryItems, type GalleryItem } from "@/data/gallery";
import { business } from "@/data/siteContent";
import { usePageMeta } from "@/hooks/usePageMeta";

const filters = [
  { key: "alle", label: "Alle", shows: () => true },
  { key: "extensions", label: "Vippeextensions", shows: (item: GalleryItem) => !item.loft },
  { key: "loft", label: "Vippeløft", shows: (item: GalleryItem) => Boolean(item.loft) },
];

/** Bilder av begge øyne får brede felt, så ingen øyne kuttes. */
const isWide = (item: GalleryItem) => item.width / item.height > 1.4;

export default function Galleri() {
  const [filter, setFilter] = useState(filters[0]);
  const [active, setActive] = useState<number | null>(null);
  const items = galleryItems.filter(filter.shows);
  // Et oddetall kvadrater gir et hull på mobil, så da får det første hele bredden.
  const oddSquares = items.filter((item) => !isWide(item)).length % 2 === 1;
  const step = (delta: number) =>
    setActive((i) => (i === null ? i : (i + delta + items.length) % items.length));

  usePageMeta(pages.galleri);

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
    <section className="mx-auto max-w-6xl px-5 py-10">
      <h1 className="heading mb-5">Fra stolen hos Linh</h1>

      <div className="mb-5 inline-flex max-w-full gap-1 rounded-full bg-night-raised p-1">
        {filters.map((option) => (
          <button
            key={option.key}
            type="button"
            aria-pressed={option.key === filter.key}
            onClick={() => setFilter(option)}
            className="min-h-11 rounded-full px-4 text-sm font-semibold aria-pressed:bg-ivory aria-pressed:text-ink"
          >
            {option.label}
          </button>
        ))}
      </div>

      <ul className="grid grid-flow-row-dense grid-cols-2 gap-1 md:grid-cols-6">
        {items.map((item, index) => {
          const wide = isWide(item);
          const span = wide ? "col-span-2 md:col-span-4" : "md:col-span-2";
          const big = index === 0 && !wide && oddSquares;
          const sizes = wide ? "(min-width: 768px) 740px, 100vw" : "(min-width: 768px) 370px, 50vw";
          // Brede felt har bildets egen form på mobil, og samme høyde som kvadratene på laptop.
          const shape = `w-full object-cover md:h-full ${
            wide ? "aspect-(--ratio) md:aspect-[2/1]" : "aspect-square"
          }`;
          return (
            <li
              key={item.src}
              className={`${span} ${big ? "col-span-2" : ""}`}
              style={{ "--ratio": item.width / item.height } as CSSProperties}
            >
              {item.video ? (
                <Clip
                  clip={item}
                  onOpen={() => setActive(index)}
                  suspended={active !== null}
                  wrapperClassName="h-full"
                  className={shape}
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setActive(index)}
                  className="block h-full w-full"
                >
                  <Photo
                    photo={item}
                    sizes={sizes}
                    loading={index < 3 ? "eager" : "lazy"}
                    className={shape}
                  />
                </button>
              )}
            </li>
          );
        })}
      </ul>

      <a
        href={business.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-link mt-4"
      >
        Se mer på Instagram
      </a>

      <Modal
        open={active !== null}
        onClose={() => setActive(null)}
        label="Forstørret visning"
        className="h-dvh w-screen bg-night text-ivory"
      >
        {active === null ? null : (
          <div
            className="flex min-h-0 flex-1 flex-col"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") step(-1);
              if (event.key === "ArrowRight") step(1);
            }}
          >
            <CloseButton onClick={() => setActive(null)} label="Lukk" className="m-2 self-end" />
            {items[active].video ? (
              <Clip
                key={items[active].src}
                clip={items[active]}
                wrapperClassName="min-h-0 flex-1"
                className="h-full w-full object-contain"
              />
            ) : (
              <Photo
                photo={items[active]}
                sizes="100vw"
                className="min-h-0 w-full flex-1 object-contain"
              />
            )}
            <div className="flex items-center justify-center gap-6 p-4">
              <button type="button" onClick={() => step(-1)} className="text-link">
                Forrige
              </button>
              <span aria-live="polite">
                {active + 1} av {items.length}
              </span>
              <button type="button" onClick={() => step(1)} className="text-link">
                Neste
              </button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
