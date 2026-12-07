import { Link } from "react-router-dom";
import ServiceList from "@/components/ui/ServiceList";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useI18n } from "@/i18n";

export default function Tjenester() {
  const { t, path } = useI18n();
  usePageMeta("tjenester");

  return (
    <section className="bg-powder text-ink">
      <div className="mx-auto max-w-3xl px-5 py-12">
        <h1 className="heading mb-6">{t.services.heading}</h1>
        <ServiceList detailed />
        <Link to={path("priser")} className="text-link mt-4">
          {t.services.allPrices}
        </Link>
      </div>
    </section>
  );
}
