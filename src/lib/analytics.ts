// Samtykke til Google: Analytics og kartet lastes først når den besøkende har sagt ja.
import { siteUrl } from "@/data/seo";

/** Målings-ID-en er ikke hemmelig: den sendes til alle som godtar. */
const measurementId = "G-VF573X3RL5";
/** Fikk nytt navn da samtykket også begynte å gjelde kartet, så alle spørres på nytt. */
const storageKey = "google-samtykke";
/** Satt når man har trykket «Vis kart» uten å ha godtatt resten. */
const mapKey = "kart-samtykke";

export type Consent = "granted" | "denied";
type EventName = "bestill_trykk" | "gavekort_trykk" | "kontaktskjema_sendt";

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

const listeners = new Set<() => void>();
/** Sant når man har bedt om å endre valget sitt. */
let askingAgain = false;
/** Brukes når nettleseren ikke lar oss lagre valget. */
let unsaved: Consent | null = null;
let unsavedMap = false;
let loaded = false;

/** Valget som gjelder nå, eller null før man har svart. */
export function getConsent(): Consent | null {
  try {
    const value = localStorage.getItem(storageKey);
    return value === "granted" || value === "denied" ? value : unsaved;
  } catch {
    return unsaved;
  }
}

function notify() {
  listeners.forEach((listener) => listener());
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function isAsking() {
  return askingAgain || getConsent() === null;
}

export function isMapAllowed() {
  if (unsavedMap || getConsent() === "granted") return true;
  try {
    return localStorage.getItem(mapKey) === "ja";
  } catch {
    return false;
  }
}

export function allowMap() {
  unsavedMap = true;
  try {
    localStorage.setItem(mapKey, "ja");
  } catch {
    // Valget huskes da bare til siden lukkes.
  }
  notify();
}

export function askAgain() {
  askingAgain = true;
  notify();
}

/** Lukker vinduet igjen uten å endre valget. */
export function closeAsk() {
  askingAgain = false;
  notify();
}

// gtag.js forstår bare «arguments», ikke en vanlig liste. Parameteren finnes for typesjekken.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function gtag(..._args: unknown[]) {
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer?.push(arguments);
}

/** Lokalt og på forhåndsvisninger sendes ingenting, så tallene bare viser ekte besøk. */
function setSending(allowed: boolean) {
  const live = window.location.hostname === new URL(siteUrl).hostname;
  Object.assign(window, { [`ga-disable-${measurementId}`]: !(allowed && live) });
}

function track(name: EventName) {
  if (loaded && getConsent() === "granted") gtag("event", name);
}

function trackBookingClick(event: MouseEvent) {
  const link = (event.target as Element).closest?.('a[href^="https://bestill.timma.no/"]');
  if (!link) return;
  track(link.getAttribute("href")!.includes("/giftcard/") ? "gavekort_trykk" : "bestill_trykk");
}

export function trackContactSent() {
  track("kontaktskjema_sendt");
}

function removeCookies() {
  const names = document.cookie.split("; ").map((cookie) => cookie.split("=")[0]);
  const { hostname } = window.location;
  // Google legger dem på det øverste domenet den får lov til, altså uten «www».
  const domains = [hostname, `.${hostname}`, `.${hostname.replace(/^www\./, "")}`];

  for (const name of names.filter((name) => name.startsWith("_ga"))) {
    for (const domain of ["", ...domains.map((value) => `; domain=${value}`)]) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain}`;
    }
  }
}

/** Gjør det valget sier. Trygg å kalle flere ganger. */
export function applyConsent() {
  const granted = getConsent() === "granted";
  setSending(granted);

  if (!granted) {
    removeCookies();
    return;
  }
  if (loaded) return;
  loaded = true;

  window.dataLayer = window.dataLayer ?? [];
  gtag("js", new Date());
  // Ingen annonsefunksjoner: det er ikke det vi har spurt om.
  gtag("config", measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.append(script);
  document.addEventListener("click", trackBookingClick);
}

export function setConsent(value: Consent) {
  unsaved = value;
  askingAgain = false;
  if (value === "denied") unsavedMap = false;
  try {
    // Et nei trekker også tilbake kartet.
    if (value === "denied") localStorage.removeItem(mapKey);
    localStorage.setItem(storageKey, value);
  } catch {
    // Valget huskes da bare til siden lukkes.
  }
  applyConsent();
  notify();
}
