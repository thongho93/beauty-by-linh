import { useEffect, useSyncExternalStore } from "react";
import { getSnow, getSnowOnServer, initSnow, subscribeSnow } from "@/lib/snow";

/** Rolig snø over hele siden når banner-skjemaet har den på. Tegner ingenting i HTML-en. */
export default function Snow() {
  const { available, off } = useSyncExternalStore(subscribeSnow, getSnow, getSnowOnServer);
  const running = available && !off;

  useEffect(initSnow, []);

  useEffect(() => {
    if (!running) return;
    let stop = () => {};
    let cancelled = false;
    // Lastes når siden er ferdig tegnet, så den ikke går ut over første visning.
    const start = () =>
      import("@/lib/snowCanvas").then(({ startSnow }) => {
        if (!cancelled) stop = startSnow();
      });
    const idle =
      window.requestIdleCallback?.(start, { timeout: 2000 }) ?? window.setTimeout(start, 300);

    return () => {
      cancelled = true;
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      stop();
    };
  }, [running]);

  return null;
}
