// Om snøfallet skal gå akkurat nå. Selve tegningen ligger i snowCanvas.ts og lastes først da.
import { snowEnabled, todayInNorway } from "@/data/banner";

const offKey = "snofall-av";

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
    return sessionStorage.getItem(offKey) === "ja";
  } catch {
    return false;
  }
}

/**
 * Sjekker innstillingene og datoene i nettleseren. Besøkende som har bedt om mindre bevegelse
 * får ikke snø, og da vises heller ikke bryteren.
 */
export function initSnow() {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const update = () =>
    set({ available: snowEnabled(todayInNorway()) && !motion.matches, off: readOff() });

  update();
  motion.addEventListener("change", update);
  return () => motion.removeEventListener("change", update);
}

export function toggleSnow() {
  const off = !state.off;
  try {
    sessionStorage.setItem(offKey, off ? "ja" : "nei");
  } catch {
    // Valget gjelder da bare til siden lastes på nytt.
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
