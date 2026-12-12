import { useEffect, useRef, useState } from "react";

/**
 * Hjelpetekst som vises med en gang man holder over knappen eller tabber til den. Nettleserens
 * egen (title) kommer først etter en liten stund. Ligger inne i en knapp med klassen «group»,
 * og knappen må ha sitt eget navn i aria-label.
 */
export default function Tooltip({ text, className }: { text: string; className: string }) {
  const anchor = useRef<HTMLSpanElement>(null);
  // Escape skjuler teksten til man holder over knappen eller tabber til den igjen.
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const button = anchor.current?.parentElement;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDismissed(true);
    };
    const reset = () => setDismissed(false);
    document.addEventListener("keydown", onKey);
    button?.addEventListener("pointerenter", reset);
    button?.addEventListener("focus", reset);
    return () => {
      document.removeEventListener("keydown", onKey);
      button?.removeEventListener("pointerenter", reset);
      button?.removeEventListener("focus", reset);
    };
  }, []);

  return (
    <span
      ref={anchor}
      aria-hidden="true"
      className={`absolute hidden ${dismissed ? "" : "group-hover:block group-focus-visible:block"} ${className}`}
    >
      <span className="block w-max max-w-[min(18rem,calc(100vw-2rem))] rounded-lg border border-ink-soft/40 bg-ivory px-3 py-1.5 text-sm leading-snug text-ink shadow-lg">
        {text}
      </span>
    </span>
  );
}
