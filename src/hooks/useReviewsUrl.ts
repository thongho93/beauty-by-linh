import { useSyncExternalStore } from "react";
import { business } from "@/data/siteContent";

// Samme grense som Timma bruker for omtalesiden.
const narrowScreen = "(max-width: 767.98px)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(narrowScreen);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function useReviewsUrl() {
  const isNarrow = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(narrowScreen).matches,
    // Ved forhåndsrendring finnes det ingen skjerm.
    () => false,
  );
  return isNarrow ? business.reviewsUrl.narrow : business.reviewsUrl.wide;
}
