import type { MouseEvent } from "react";

/**
 * Nederst i heroen, som fyller skjermen: viser at det kommer mer, og ruller dit ved trykk.
 * Lenken virker også før siden er ferdig lastet.
 */
export default function ScrollCue({ targetId, label }: { targetId: string; label: string }) {
  function scroll(event: MouseEvent) {
    const target = document.getElementById(targetId);
    if (!target) return;
    event.preventDefault();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth" });
  }

  return (
    <a
      href={`#${targetId}`}
      onClick={scroll}
      className="flex min-h-11 flex-col items-center justify-center self-center px-6 pb-2 text-sm text-mist hover:text-ivory min-[59.375rem]:pb-5"
    >
      {label}
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="scroll-cue text-rose"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </a>
  );
}
