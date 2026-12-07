import ContactSection from "@/components/layout/ContactSection";
import { pages } from "@/data/seo";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function FinnMeg() {
  usePageMeta(pages.finnMeg);

  return <ContactSection heading="h1" className="min-h-[calc(100svh-4rem)]" />;
}
