import type { MouseEventHandler, ReactNode } from "react";

interface Props {
  side: "left" | "right";
  label: string;
  onClick: MouseEventHandler<HTMLButtonElement>;
  className?: string;
  /** Innholdet i et 24 × 24 ikon tegnet med strek. */
  children: ReactNode;
}

/** Liten rund knapp i hjørnet nederst. Ligger over bestillingslinjen på mobil og nettbrett. */
export default function FloatingButton({ side, label, onClick, className = "", children }: Props) {
  const corner = side === "left" ? "left-3 min-[950px]:left-5" : "right-3 min-[950px]:right-5";

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={`fixed bottom-[calc(5.75rem+env(safe-area-inset-bottom))] z-20 grid h-11 w-11 place-items-center rounded-full border border-rose bg-night-raised text-rose shadow-lg hover:text-ivory min-[950px]:bottom-5 ${corner} ${className}`}
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        {children}
      </svg>
    </button>
  );
}
