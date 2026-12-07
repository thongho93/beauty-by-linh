import { useState } from "react";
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

  return (
    <section className="mx-auto max-w-6xl px-5 py-10">
      <h1 className="heading mb-6">Fra stolen hos Linh</h1>

      <ul className="grid grid-cols-2 gap-1 md:grid-cols-3">
        {galleryPhotos.map((photo, index) => (
          <li key={photo.src} className="first:col-span-2 md:first:col-span-1 md:last:col-span-3">
            <button type="button" onClick={() => setActive(index)} className="block w-full">
              <Photo
                photo={photo}
                sizes="(min-width: 768px) 370px, 50vw"
                loading={index < 3 ? "eager" : "lazy"}
                className="h-48 w-full object-cover md:h-80"
              />
            </button>
          </li>
        ))}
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
