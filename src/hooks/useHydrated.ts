import { useSyncExternalStore } from "react";

const noSubscription = () => () => {};

/**
 * Usant under forhåndsrendring og første visning, sant etterpå. Bruk den før noe
 * leses fra adressen etter «?», som den ferdige HTML-en ikke kjenner.
 */
export function useHydrated() {
  return useSyncExternalStore(
    noSubscription,
    () => true,
    () => false,
  );
}
