import { Link } from "react-router-dom";
import { services } from "@/data/siteContent";
import { useI18n } from "@/i18n";

export default function ServiceList({ detailed = false }: { detailed?: boolean }) {
  const { t, path } = useI18n();

  return (
    <ul className="border-b border-powder-line">
      {services
        .filter((service) => detailed || service.key !== "tint")
        .map((service) => (
          <li key={service.key} className="border-t border-powder-line">
            <Link
              to={path(service.page) + (service.query ?? "")}
              className="group flex items-center gap-4 py-4 sm:gap-8 sm:py-6"
            >
              <img
                src={service.thumb}
                alt=""
                width={432}
                height={432}
                loading="lazy"
                className="h-22 w-22 shrink-0 rounded-full sm:h-36 sm:w-36"
              />
              <span className="flex flex-col gap-1">
                <span className="text-xl font-semibold group-hover:underline sm:text-2xl">
                  {t.services[service.key].title}
                </span>
                <span className="leading-snug text-ink-soft">
                  {t.services[service.key][detailed ? "description" : "summary"]}
                </span>
                <span>{service.from ? t.common.from(service.price) : service.price}</span>
              </span>
            </Link>
          </li>
        ))}
    </ul>
  );
}
