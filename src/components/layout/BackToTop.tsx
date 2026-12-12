import type { MouseEvent } from "react";
import FloatingButton from "@/components/ui/FloatingButton";
import { useScrolledPast } from "@/hooks/useScrolledPast";
import { useI18n } from "@/i18n";

function toTop(event: MouseEvent) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
  // Trykket med tastaturet: knappen forsvinner øverst, så fokus flyttes til toppen.
  if (event.detail === 0) {
    document.querySelector<HTMLElement>("header a")?.focus({ preventScroll: true });
  }
}

/** Dukker opp nede til høyre når man har rullet et stykke ned. */
export default function BackToTop() {
  const label = useI18n().t.nav.toTop;
  const visible = useScrolledPast(() => window.innerHeight / 2);

  if (!visible) return null;

  return (
    <FloatingButton side="right" label={label} onClick={toTop}>
      <path d="m6 15 6-6 6 6" />
    </FloatingButton>
  );
}
