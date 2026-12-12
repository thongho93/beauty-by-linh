import { useSyncExternalStore } from "react";

function subscribe(listener: () => void) {
  window.addEventListener("scroll", listener, { passive: true });
  return () => window.removeEventListener("scroll", listener);
}

/** Sant når man har rullet forbi «limit» piksler. Alltid usant i den ferdige HTML-en. */
export function useScrolledPast(limit: () => number) {
  return useSyncExternalStore(
    subscribe,
    () => window.scrollY > limit(),
    () => false,
  );
}
