import type { ReactNode } from "react";
import { business } from "@/data/siteContent";

/** Alle bestillingsknapper går rett til Timmas liste over vippebehandlinger. */
export default function BookingLink({
  children,
  className,
  onClick,
}: {
  children: ReactNode;
  className: string;
  onClick?: () => void;
}) {
  return (
    <a href={business.serviceListUrl} onClick={onClick} className={className}>
      {children}
    </a>
  );
}
