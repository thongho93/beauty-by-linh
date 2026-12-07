import { Link } from "react-router-dom";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useI18n } from "@/i18n";

export default function NotFound() {
  const { t, path } = useI18n();
  usePageMeta(null);

  return (
    <section className="mx-auto flex min-h-[60svh] max-w-3xl flex-col justify-center gap-4 px-5 py-14">
      <h1 className="heading">{t.notFound.heading}</h1>
      <p className="text-mist">{t.notFound.text}</p>
      <div className="flex flex-wrap gap-x-6">
        <Link to={path("home")} className="text-link">
          {t.notFound.home}
        </Link>
        <Link to={path("priser")} className="text-link">
          {t.notFound.prices}
        </Link>
      </div>
    </section>
  );
}
