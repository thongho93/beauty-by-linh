import { useEffect, useRef } from "react";

/** Hvor bred uttoningen er. */
const fade = "2.5rem";

/**
 * For en rad som rulles sidelengs: toner ut kanten det finnes mer bak. Elementet må ha en
 * mask-image som leser --fade-left og --fade-right.
 */
export function useEdgeFade<T extends HTMLElement>(content: string) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const row = ref.current;
    if (!row) return;
    const update = () => {
      const rest = row.scrollWidth - row.clientWidth - row.scrollLeft;
      row.style.setProperty("--fade-left", row.scrollLeft > 1 ? fade : "0px");
      row.style.setProperty("--fade-right", rest > 1 ? fade : "0px");
    };
    update();
    row.addEventListener("scroll", update, { passive: true });
    const resize = new ResizeObserver(update);
    resize.observe(row);
    return () => {
      row.removeEventListener("scroll", update);
      resize.disconnect();
    };
    // content: teksten i raden bytter med språket, og da må det måles på nytt.
  }, [content]);

  return ref;
}
