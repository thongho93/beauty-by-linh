// «Legg til på hjemskjermen»: hva slags telefon det er, og Androids eget installeringsvindu.

interface InstallPrompt extends Event {
  prompt: () => Promise<unknown>;
}

let deferred: InstallPrompt | null = null;
const listeners = new Set<() => void>();
const changed = () => listeners.forEach((listener) => listener());

// Chrome sender hendelsen tidlig, så den må fanges før menyen åpnes.
if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferred = event as InstallPrompt;
    changed();
  });
  window.addEventListener("appinstalled", () => {
    deferred = null;
    changed();
  });
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const canPrompt = () => deferred !== null;

export function promptInstall() {
  const event = deferred;
  // Hver hendelse kan bare brukes én gang.
  deferred = null;
  changed();
  void event?.prompt();
}

/** null på datamaskin, og når siden alt er åpnet fra hjemskjermen. */
export function phone(): "ios" | "android" | null {
  const standalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true;
  if (standalone) return null;

  const agent = navigator.userAgent;
  if (/Android/.test(agent)) return "android";
  // iPad utgir seg for å være en Mac, men har berøringsskjerm.
  if (/iPhone|iPad|iPod/.test(agent) || (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1)) {
    return "ios";
  }
  return null;
}

/** Nettleseren inne i Instagram og Facebook kan ikke legge noe til på hjemskjermen. */
export const insideOtherApp = () => /Instagram|FBAN|FBAV/.test(navigator.userAgent);
