import type { ReactNode } from "react";
import { business } from "@/data/siteContent";
import { useMediaQuery } from "@/hooks/useMediaQuery";

/**
 * Går til Timma: hele listen, eller én behandling når href er satt.
 * På laptop åpnes det i ny fane, på mobil i samme.
 */
export default function BookingLink({
  children,
  className,
  onClick,
  href = business.serviceListUrl,
}: {
  children: ReactNode;
  className: string;
  onClick?: () => void;
  href?: string;
}) {
  // Samme bredde som toppmenyen bytter til laptopvisning.
  const newTab = useMediaQuery("(min-width: 950px)");

  return (
    <a
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      onClick={onClick}
      className={className}
    >
      {children}
    </a>
  );
}
