import { business } from "@/data/siteContent";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export function useReviewsUrl() {
  // Samme grense som Timma bruker for omtalesiden.
  const isNarrow = useMediaQuery("(max-width: 767.98px)");
  return isNarrow ? business.reviewsUrl.narrow : business.reviewsUrl.wide;
}
