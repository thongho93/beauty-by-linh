import { Link } from "react-router-dom";
import FaqList from "@/components/ui/FaqList";
import Photo from "@/components/ui/Photo";
import PriceList from "@/components/ui/PriceList";
import { pages } from "@/data/seo";
import { liftFaqs, photos, priceCategories } from "@/data/siteContent";
import { usePageMeta } from "@/hooks/usePageMeta";

// Fjerning av extensions hører til samme prisgruppe, men ikke til denne siden.
const liftItems = priceCategories
  .find((category) => category.key === "loft")!
  .items.filter((item) => !item.name.startsWith("Fjerning"));

export default function VippeloftPage() {
  usePageMeta(pages.vippeloft);

  return (
    <>
      <section className="mx-auto grid max-w-5xl gap-8 px-5 py-10 md:grid-cols-2 md:items-center">
        <div>
          <h1 className="heading">Vippeløft i Oslo</h1>
          <p className="mt-3 max-w-md leading-relaxed text-mist">
            Vippeløft bøyer dine egne vipper oppover, uten extensions. Du får et mer åpent blikk i
            omtrent 4–8 uker. Linh tar imot på Bryn.
          </p>
        </div>
        <Photo
          photo={photos.naturalCurl}
          sizes="(min-width: 768px) 480px, 100vw"
          fetchPriority="high"
          className="w-full rounded-2xl"
        />
      </section>

      <section className="bg-powder text-ink">
        <div className="mx-auto max-w-2xl px-5 py-14">
          <h2 className="heading mb-4">Priser</h2>
          <p className="mb-2 text-ink-soft">Trykk på en behandling for å bestille.</p>
          <PriceList items={liftItems} />
          <Link to="/vippeextensions" className="text-link mt-4">
            Vil du heller ha mer lengde og fylde? Se vippeextensions
          </Link>
        </div>
      </section>

      <FaqList items={liftFaqs} />
    </>
  );
}
