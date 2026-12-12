import type { MouseEvent } from "react";
import { Outlet } from "react-router-dom";
import BookingBar from "@/components/booking/BookingBar";
import BackToTop from "@/components/layout/BackToTop";
import ConsentBanner from "@/components/layout/ConsentBanner";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Snow from "@/components/layout/Snow";
import { useI18n } from "@/i18n";

/** Flytter fokus til innholdet, uten å legge «#innhold» i adressen. */
function skipToContent(event: MouseEvent) {
  event.preventDefault();
  const main = document.getElementById("innhold");
  main?.focus({ preventScroll: true });
  main?.scrollIntoView();
}

export default function Layout() {
  const { t } = useI18n();

  return (
    <>
      {/* Utenfor skjermen til man tabber til den. */}
      <a
        href="#innhold"
        onClick={skipToContent}
        className="fixed top-3 left-3 z-50 -translate-y-[200%] rounded-full bg-ivory px-5 py-3 font-semibold text-ink focus:translate-y-0"
      >
        {t.nav.skip}
      </a>
      <Header />
      <main id="innhold" tabIndex={-1} className="scroll-mt-16 outline-none">
        <Outlet />
      </main>
      <Footer />
      <BookingBar />
      <BackToTop />
      <ConsentBanner />
      <Snow />
    </>
  );
}
