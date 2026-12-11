import { cancellation } from "@/data/siteContent";
import { useI18n } from "@/i18n";

/** Vilkårene slik de også står hos Timma, vist der kunden velger behandling. */
export default function CancellationNote({ className = "" }: { className?: string }) {
  const { timmaLanguage } = useI18n();

  return <p className={`text-sm leading-relaxed ${className}`}>{cancellation[timmaLanguage]}</p>;
}
