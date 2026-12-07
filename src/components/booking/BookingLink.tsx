import type { ReactNode } from "react";
import { business } from "@/data/siteContent";

/** Går til Timma: hele listen, eller én behandling når href er satt. */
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
  return (
    <a href={href} onClick={onClick} className={className}>
      {children}
    </a>
  );
}
