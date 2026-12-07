import { useRef, useState, type TouchEvent } from "react";
import CloseButton from "@/components/ui/CloseButton";
import Modal from "@/components/ui/Modal";
import Photo from "@/components/ui/Photo";
import { pages } from "@/data/seo";
import { business, galleryPhotos } from "@/data/siteContent";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function Galleri() {
  const [active, setActive] = useState<number | null>(null);
  const step = (delta: number) =>
    setActive((i) => (i === null ? i : (i + delta + galleryPhotos.length) % galleryPhotos.length));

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
      <h1 className="heading mb-6">Fra stolen hos Linh</h1>

      {/* Bilder av begge øyne får brede felt, så ingen øyne kuttes. */}
      <ul className="grid grid-flow-row-dense grid-cols-2 gap-1 md:grid-cols-6">
        {galleryPhotos.map((photo, index) => {
          const wide = photo.width / photo.height > 1.4;
          const span = wide ? "col-span-2 md:col-span-4" : "md:col-span-2";
          return (
            <li key={photo.src} className={`${span} ${index === 0 ? "col-span-2" : ""}`}>
              <button
                type="button"
                onClick={() => setActive(index)}
                className="relative block h-full w-full"
              >
                <Photo
                  photo={photo}
                  sizes={
                    wide ? "(min-width: 768px) 740px, 100vw" : "(min-width: 768px) 370px, 50vw"
                  }
                  loading={index < 3 ? "eager" : "lazy"}
                  className={
                    wide
                      ? "aspect-video w-full object-cover md:absolute md:inset-0 md:aspect-auto md:h-full"
                      : "aspect-square w-full object-cover"
                  }
                />
              </button>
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
        Se flere på Instagram
      </a>

      <Modal
        open={active !== null}
        onClose={() => setActive(null)}
        label="Forstørret bilde"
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
            <CloseButton
              onClick={() => setActive(null)}
              label="Lukk bilde"
              className="m-2 self-end"
            />
            <Photo
              photo={galleryPhotos[active]}
              sizes="100vw"
              className="min-h-0 w-full flex-1 object-contain"
            />
            <div className="flex items-center justify-center gap-6 p-4">
              <button type="button" onClick={() => step(-1)} className="text-link">
                Forrige
              </button>
              <span aria-live="polite">
                {active + 1} av {galleryPhotos.length}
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
