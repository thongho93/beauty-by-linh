// Om snøfallet skal gå akkurat nå. Eieren slår det på i Pages CMS (banner-skjemaet), og
// besøkende kan slå det av for seg selv med knappen i toppmenyen. Selve tegningen ligger i
// snowCanvas.ts og lastes først når den trengs.
import { snowEnabled, todayInNorway } from "@/data/banner";

const offKey = "snofall-av";

/** available: det kan snø i dag. off: den besøkende har slått det av. */
type State = { available: boolean; off: boolean };

const listeners = new Set<() => void>();
const server: State = { available: false, off: false };
let state: State = server;

function set(next: State) {
  if (next.available === state.available && next.off === state.off) return;
  state = next;
  listeners.forEach((listener) => listener());
}

function readOff() {
  try {
    return localStorage.getItem(offKey) === "ja";
  } catch {
    return false;
  }
}

/**
 * Sjekker innstillingene og datoene i nettleseren. Besøkende som har bedt om mindre bevegelse
 * får ikke snø, og da vises heller ikke knappen.
 */
export function initSnow() {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const update = () =>
    set({ available: snowEnabled(todayInNorway()) && !motion.matches, off: readOff() });

  update();
  motion.addEventListener("change", update);
  return () => motion.removeEventListener("change", update);
}

/** Slår snøen av eller på, og husker valget til neste besøk. */
export function toggleSnow() {
  const off = !state.off;
  try {
    if (off) localStorage.setItem(offKey, "ja");
    else localStorage.removeItem(offKey);
  } catch {
    // Nettleseren tillater ikke lagring: valget gjelder til siden lukkes.
  }
  set({ ...state, off });
}

export function subscribeSnow(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const getSnow = () => state;
export const getSnowOnServer = () => server;
