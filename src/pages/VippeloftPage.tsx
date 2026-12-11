import { Link } from "react-router-dom";
import CancellationNote from "@/components/ui/CancellationNote";
import FaqList from "@/components/ui/FaqList";
import Photo from "@/components/ui/Photo";
import PriceList from "@/components/ui/PriceList";
import { photos, priceCategories } from "@/data/siteContent";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useI18n } from "@/i18n";

// Fjerning av extensions hører til samme prisgruppe, men ikke til denne siden.
const liftItems = priceCategories
  .find((category) => category.key === "loft")!
  .items.filter((item) => item.id !== "removal");

export default function VippeloftPage() {
  const { t, path } = useI18n();
  usePageMeta("vippeloft");

  return (
    <>
      <section className="mx-auto grid max-w-5xl gap-8 px-5 py-10 md:grid-cols-2 md:items-center">
        <div>
          <h1 className="heading">{t.liftPage.heading}</h1>
          <p className="mt-3 max-w-md leading-relaxed text-mist">{t.liftPage.intro}</p>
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
          <h2 className="heading mb-4">{t.prices.heading}</h2>
          <p className="mb-2 text-ink-soft">{t.common.tapToBook}</p>
          <PriceList items={liftItems} />
          <CancellationNote className="mt-4 text-ink-soft" />
          <Link to={path("vippeextensions")} className="text-link mt-4">
            {t.liftPage.seeExtensions}
          </Link>
        </div>
      </section>

      <FaqList items={t.liftPage.faqs} />
    </>
  );
}
