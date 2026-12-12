import { useEffect, useRef } from "react";

/**
 * Lar innholdet gli rolig opp første gang det rulles inn i bildet. Uten JavaScript, i den
 * forhåndsrendrede siden og for det som allerede synes, står alt framme fra start.
 */
export function useReveal<T extends Element>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;

    element.setAttribute("data-reveal", "hidden");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        element.setAttribute("data-reveal", "shown");
        observer.disconnect();
      },
      // Venter til elementet er godt inne på skjermen, så man rekker å se at det kommer.
      { rootMargin: "0px 0px -25% 0px" },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      element.removeAttribute("data-reveal");
    };
  }, []);

  return ref;
}
