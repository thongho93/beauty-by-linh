// Om snøfallet skal gå akkurat nå. Det slås av og på i Pages CMS (banner-skjemaet), ikke av
// besøkende. Selve tegningen ligger i snowCanvas.ts og lastes først når den trengs.
import { snowEnabled, todayInNorway } from "@/data/banner";

const listeners = new Set<() => void>();
let running = false;

function set(next: boolean) {
  if (next === running) return;
  running = next;
  listeners.forEach((listener) => listener());
}

/**
 * Sjekker innstillingene og datoene i nettleseren. Besøkende som har bedt om mindre bevegelse
 * får ikke snø.
 */
export function initSnow() {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const update = () => set(snowEnabled(todayInNorway()) && !motion.matches);

  update();
  motion.addEventListener("change", update);
  return () => motion.removeEventListener("change", update);
}

export function subscribeSnow(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const getSnow = () => running;
export const getSnowOnServer = () => false;
