import type { PriceCategory } from "@/data/siteContent";

const paymentLinks: Record<PriceCategory["key"], string> = {
  nytt: import.meta.env.VITE_STRIPE_PAYMENT_LINK_NEW_SET?.trim() ?? "",
  pafyll: import.meta.env.VITE_STRIPE_PAYMENT_LINK_REFILL?.trim() ?? "",
  loft: import.meta.env.VITE_STRIPE_PAYMENT_LINK_LIFT?.trim() ?? "",
};

export function getStripePaymentLink(key: PriceCategory["key"]): string | null {
  return paymentLinks[key] || null;
}
