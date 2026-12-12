import type { ReactNode } from "react";
import { timma } from "@/data/siteContent";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useI18n } from "@/i18n";

/**
 * Går til Timma: hele listen, eller én behandling når href er satt.
 * På laptop åpnes det i ny fane, på mobil i samme.
 */
export default function BookingLink({
  children,
  className,
  onClick,
  href,
}: {
  children: ReactNode;
  className: string;
  onClick?: () => void;
  href?: string;
}) {
  const { timmaLanguage } = useI18n();
  // Samme bredde som toppmenyen bytter til laptopvisning.
  const newTab = useMediaQuery("(min-width: 59.375rem)");

  return (
    <a
      href={href ?? timma[timmaLanguage].serviceList}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      onClick={onClick}
      className={className}
    >
      {children}
    </a>
  );
}
