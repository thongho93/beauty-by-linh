import { useI18n } from "@/i18n";

export default function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const { t } = useI18n();
  // Halvparten i hver kolonne, så rekkefølgen blir den samme når de står under hverandre på mobil.
  const half = Math.ceil(items.length / 2);
  const columns = [items.slice(0, half), items.slice(half)];

  return (
    <section className="mx-auto w-full max-w-5xl px-5 py-14">
      <h2 className="heading mb-6">{t.common.faqHeading}</h2>
      {/* To uavhengige kolonner fra nettbrett og opp: et åpnet svar flytter bare sin egen. */}
      <div className="grid items-start md:grid-cols-2 md:gap-x-10">
        {columns.map((column, index) => (
          <div key={index}>
            {column.map((faq) => (
              <details key={faq.q} className="group border-t border-line">
                <summary className="flex min-h-14 list-none items-center justify-between gap-4 py-3 text-lg [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  {/* Viser at spørsmålet kan åpnes, og snur seg når det er åpent. */}
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    aria-hidden="true"
                    className="shrink-0 text-rose transition-transform group-open:rotate-180 motion-reduce:transition-none"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </summary>
                <p className="pb-5 leading-relaxed text-mist">{faq.a}</p>
              </details>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
