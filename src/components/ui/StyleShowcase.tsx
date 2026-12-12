import { useState } from "react";
import { Link } from "react-router-dom";
import BookingLink from "@/components/booking/BookingLink";
import Photo from "@/components/ui/Photo";
import { galleryItems, type GalleryItem, type GalleryStyle } from "@/data/gallery";
import { isVisible, timmaService, type ServiceId } from "@/data/siteContent";
import { useReveal } from "@/hooks/useReveal";
import { useI18n } from "@/i18n";

/** Stilene i galleriet, og behandlingen bestillingen går til. */
const services: [GalleryStyle, ServiceId][] = [
  ["klassisk", "classicNew"],
  ["pluss", "classicPlusNew"],
  ["volum", "volumeNew"],
  ["mix", "mixNew"],
  ["mega", "megaNew"],
];

/** Bredere bilder enn dette viser begge øyne, og da havner nesen midt i rammen. */
const widestShape = 2.4;

// Bildene kommer fra galleriet, i samme rekkefølge. En stil uten bilde vises ikke.
const choices = services
  .map(([style, service]) => ({
    style,
    service,
    images: galleryItems
      .filter((item) => item.style === style && !item.video && !item.loft)
      .filter((item) => item.width / item.height <= widestShape)
      .slice(0, 3),
  }))
  .filter(({ service, images }) => images.length > 0 && isVisible(service));

// Den første i listen, Classic, er valgt når siden åpnes.
const first = choices[0];

/** Velg en stil og se hvordan den ser ut. Bildet toner over til det nye. */
export default function StyleShowcase() {
  const { t, lang, path, timmaLanguage } = useI18n();
  const [choice, setChoice] = useState(first);
  // Det forrige bildet blir liggende under mens det nye toner inn.
  const [shown, setShown] = useState<{ image?: GalleryItem; previous?: GalleryItem }>({
    image: first?.images[0],
  });
  const frame = useReveal<HTMLDivElement>();
  const { image, previous } = shown;

  if (!choice || !image) return null;

  const show = (next: GalleryItem) => {
    if (next !== image) setShown({ image: next, previous: image });
  };
  const describe = (item: GalleryItem) =>
    item.alt[lang] || t.gallery.describe(t.gallery.eyes[item.eyes], item.loft);
  const photo = (item: GalleryItem, className: string) => (
    <Photo
      key={item.src}
      photo={{ ...item, alt: describe(item) }}
      sizes="(min-width: 768px) 488px, 100vw"
      loading="lazy"
      className={`absolute inset-0 h-full w-full object-cover ${className}`}
    />
  );

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(19rem,1fr)_minmax(0,32rem)] md:items-center md:gap-10 lg:gap-16">
      <div>
        <ul aria-label={t.home.chooseStyle}>
          {choices.map((option) => (
            <li key={option.style} className="border-b border-line has-aria-pressed:border-rose">
              <button
                type="button"
                aria-pressed={option.style === choice.style}
                onClick={() => {
                  setChoice(option);
                  show(option.images[0]);
                }}
                className="flex min-h-14 w-full items-center py-3 text-left text-mist transition-all duration-300 hover:text-ivory aria-pressed:pl-4 aria-pressed:text-ivory"
              >
                <span className="font-display text-2xl">{t.styles[option.style].name}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          {/* Går til den valgte behandlingen hos Timma. */}
          <BookingLink href={timmaService(choice.service, timmaLanguage)} className="btn-primary">
            {t.common.book}
          </BookingLink>
          <Link to={path("galleri")} className="text-link">
            {t.home.allMedia}
          </Link>
        </div>
      </div>

      {/* På mobil står bildet øverst, så man ser det skifte når man velger under. I koden står det
          etter valgene, så Tab går til valgene først. */}
      <div
        ref={frame}
        className="reveal order-first mx-auto w-full max-w-sm md:order-none md:max-w-none"
      >
        <div className="rounded-[2rem] border border-rose/60 p-3">
          <div className="relative aspect-[3/2] overflow-hidden rounded-[1.4rem] bg-night-raised">
            {previous && previous !== image ? photo(previous, "") : null}
            {photo(image, previous ? "style-fade" : "")}
          </div>
        </div>
        <ul className="mt-3 flex min-h-14 justify-center gap-2">
          {choice.images.map((item) => (
            <li key={item.src}>
              <button
                type="button"
                aria-pressed={item === image}
                onClick={() => show(item)}
                className="h-14 w-14 overflow-hidden rounded-lg border border-transparent opacity-50 transition-opacity hover:opacity-100 aria-pressed:border-rose aria-pressed:opacity-100"
              >
                <img
                  src={item.thumb}
                  alt={describe(item)}
                  width={160}
                  height={160}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
