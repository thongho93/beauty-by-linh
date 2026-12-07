import { useState } from "react";
import BookingLink from "@/components/booking/BookingLink";
import LashDiagram from "@/components/ui/LashDiagram";
import { lashStyles } from "@/data/siteContent";

export default function StyleFinder() {
  const [selected, setSelected] = useState(lashStyles[0]);

  return (
    <div className="grid gap-6 md:grid-cols-2 md:gap-12">
      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-2 gap-2">
          {lashStyles.map((style) => (
            <button
              key={style.key}
              type="button"
              aria-pressed={style.key === selected.key}
              onClick={() => setSelected(style)}
              className="min-h-12 rounded-xl border border-ink-soft font-semibold aria-pressed:border-powder aria-pressed:bg-powder aria-pressed:text-ink"
            >
              {style.name}
            </button>
          ))}
        </div>
        <LashDiagram style={selected} />
      </div>

      <div className="flex flex-col gap-5" aria-live="polite">
        <p className="text-lg leading-relaxed">{selected.description}</p>
        <dl className="grid grid-cols-2 gap-3 border-t border-line pt-4">
          <div>
            <dt className="text-sm text-mist">Nytt sett</dt>
            <dd className="text-2xl font-semibold">{selected.newPrice}</dd>
          </div>
          <div>
            <dt className="text-sm text-mist">Påfyll</dt>
            <dd className="text-2xl font-semibold">{selected.refillPrice}</dd>
          </div>
        </dl>
        <BookingLink href={selected.href} className="btn-primary">
          Bestill {selected.name.toLowerCase()}
        </BookingLink>
      </div>
    </div>
  );
}
