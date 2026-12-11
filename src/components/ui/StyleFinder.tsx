import { useState } from "react";
import BookingLink from "@/components/booking/BookingLink";
import LashDiagram from "@/components/ui/LashDiagram";
import { lashStyles, minutesOf, price, timmaService } from "@/data/siteContent";
import { useI18n } from "@/i18n";

export default function StyleFinder() {
  const { t, timmaLanguage } = useI18n();
  const [selected, setSelected] = useState(lashStyles[0]);
  const { name, description, suits, look } = t.styles[selected.key];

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
              className="min-h-12 rounded-xl border border-ink-soft font-semibold last:odd:col-span-2 aria-pressed:border-powder aria-pressed:bg-powder aria-pressed:text-ink"
            >
              {t.styles[style.key].name}
            </button>
          ))}
        </div>
        <LashDiagram style={selected} />
      </div>

      <div className="flex flex-col gap-5" aria-live="polite">
        <p className="text-lg leading-relaxed">{description}</p>
        <dl className="grid gap-3 border-t border-line pt-4">
          <div>
            <dt className="text-sm text-mist">{t.styles.suitsLabel}</dt>
            <dd className="leading-snug">{suits}</dd>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <dt className="text-sm text-mist">{t.styles.lookLabel}</dt>
              <dd className="leading-snug">{look}</dd>
            </div>
            <div>
              <dt className="text-sm text-mist">{t.styles.timeLabel}</dt>
              <dd className="leading-snug">
                {t.styles.time(t.prices.duration(minutesOf(selected.newId)))}
              </dd>
            </div>
          </div>
        </dl>
        <dl className="grid grid-cols-2 gap-3 border-t border-line pt-4">
          <div>
            <dt className="text-sm text-mist">{t.styles.newSet}</dt>
            <dd className="text-2xl font-semibold">{price[selected.newId]}</dd>
          </div>
          {selected.refillId ? (
            <div>
              <dt className="text-sm text-mist">{t.styles.refill}</dt>
              <dd className="text-2xl font-semibold">{price[selected.refillId]}</dd>
            </div>
          ) : null}
        </dl>
        <BookingLink href={timmaService(selected.newId, timmaLanguage)} className="btn-primary">
          {t.styles.book(name)}
        </BookingLink>
      </div>
    </div>
  );
}
