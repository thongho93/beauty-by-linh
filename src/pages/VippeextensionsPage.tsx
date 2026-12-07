import FaqList from "@/components/ui/FaqList";
import StyleFinder from "@/components/ui/StyleFinder";
import { pages } from "@/data/seo";
import { faqs, treatmentSteps } from "@/data/siteContent";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function VippeextensionsPage() {
  usePageMeta(pages.vippeextensions);

  return (
    <>
      <section className="mx-auto max-w-5xl px-5 py-10">
        <h1 className="heading">Vippeextensions i Oslo</h1>
        <p className="mb-8 mt-3 max-w-xl leading-relaxed text-mist">
          Hvor fyldig vil du ha det? Trykk på en stil for å se forskjellen. Usikker? Vi finner den
          riktige sammen når du kommer.
        </p>
        <StyleFinder />
      </section>

      <section className="bg-powder text-ink">
        <div className="mx-auto grid max-w-5xl gap-10 px-5 py-14 md:grid-cols-2">
          <div>
            <h2 className="heading">Før timen</h2>
            <p className="mt-4 leading-relaxed">
              Kom uten maskara og øyesminke, og dropp øyekrem og oljer dagen før. Et nytt sett tar
              fra 1 time og 15 minutter til 2 timer, og du ligger med øynene lukket hele veien.
            </p>
          </div>
          <ol className="flex flex-col">
            {treatmentSteps.map((step, index) => (
              <li key={step.title} className="flex gap-4 border-t border-powder-line py-4">
                <span className="font-display text-2xl" aria-hidden="true">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="mt-1 leading-relaxed text-ink-soft">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FaqList items={faqs} />
    </>
  );
}
