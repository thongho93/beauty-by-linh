import { Link } from "react-router-dom";
import Photo from "@/components/ui/Photo";
import { services } from "@/data/siteContent";

export default function ServiceList({ detailed = false }: { detailed?: boolean }) {
  return (
    <ul className="border-b border-powder-line">
      {services.map((service) => (
        <li key={service.title} className="border-t border-powder-line">
          <Link to={service.href} className="group flex items-center gap-4 py-4 sm:gap-8 sm:py-6">
            <Photo
              photo={service.photo}
              sizes="144px"
              alt=""
              loading="lazy"
              className="h-22 w-22 shrink-0 rounded-full object-cover sm:h-36 sm:w-36"
              style={{ objectPosition: service.imgPosition }}
            />
            <span className="flex flex-col gap-1">
              <span className="text-xl font-semibold group-hover:underline sm:text-2xl">
                {service.title}
              </span>
              <span className="leading-snug text-ink-soft">
                {detailed ? service.description : service.summary}
              </span>
              <span>{service.priceLabel}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
