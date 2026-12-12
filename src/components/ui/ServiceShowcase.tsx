import { Link } from "react-router-dom";
import { services } from "@/data/siteContent";
import { useReveal } from "@/hooks/useReveal";
import { useI18n } from "@/i18n";

/** Behandlingene som har et eget bilde her. */
const images: Partial<Record<string, { src: string; width: number; height: number }>> = {
  vippeextensions: { src: "/img/tjenester/extensions", width: 896, height: 597 },
  vippeloft: { src: "/img/tjenester/loft", width: 832, height: 555 },
};

function Row({ service, flipped }: { service: (typeof services)[number]; flipped: boolean }) {
  const { t, path } = useI18n();
  const ref = useReveal<HTMLLIElement>();
  const image = images[service.page];
  if (!image) return null;

  return (
    <li ref={ref}>
      <Link
        to={path(service.page) + (service.query ?? "")}
        className="group grid gap-5 md:grid-cols-12 md:items-center md:gap-12"
      >
        <img
          src={`${image.src}.webp`}
          srcSet={`${image.src}-640.webp 640w, ${image.src}.webp ${image.width}w`}
          sizes="(min-width: 768px) 560px, 100vw"
          alt=""
          width={image.width}
          height={image.height}
          loading="lazy"
          className={`reveal aspect-[3/2] w-full object-cover md:col-span-7 ${flipped ? "md:order-2" : ""}`}
        />
        <div className="reveal reveal-late flex flex-col items-start gap-3 md:col-span-5">
          <span aria-hidden="true" className="mb-3 h-px w-2/3 bg-ink/25" />
          <h3 className="font-display text-[clamp(1.75rem,1.4rem+1.4vw,2.25rem)] leading-tight">
            {t.services[service.key].title}
          </h3>
          <span className="leading-relaxed text-ink-soft">
            {t.services[service.key].description}
          </span>
          <span className="font-semibold">
            {service.from ? t.common.from(service.price) : service.price}
          </span>
          <span className="text-link group-hover:no-underline">{t.home.seeMore}</span>
        </div>
      </Link>
    </li>
  );
}

export default function ServiceShowcase() {
  const rows = services.filter((service) => images[service.page] && service.key !== "tint");

  return (
    <ul className="flex flex-col gap-14 md:gap-20">
      {rows.map((service, index) => (
        <Row key={service.key} service={service} flipped={index % 2 === 1} />
      ))}
    </ul>
  );
}
