import ContactSection from "@/components/layout/ContactSection";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function Kontakt() {
  usePageMeta("kontakt");

  return <ContactSection heading="h1" className="min-h-[calc(100svh-4rem)]" />;
}
