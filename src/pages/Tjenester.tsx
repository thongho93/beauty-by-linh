import { Link } from "react-router-dom";
import ServiceList from "@/components/ui/ServiceList";
import { pages } from "@/data/seo";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function Tjenester() {
  usePageMeta(pages.tjenester);

  return (
    <section className="bg-powder text-ink">
      <div className="mx-auto max-w-3xl px-5 py-12">
        <h1 className="heading mb-6">Behandlinger</h1>
        <ServiceList detailed />
        <Link to="/priser" className="text-link mt-4">
          Se alle priser
        </Link>
      </div>
    </section>
  );
}
