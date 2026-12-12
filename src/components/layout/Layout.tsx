import { Outlet } from "react-router-dom";
import BookingBar from "@/components/booking/BookingBar";
import BackToTop from "@/components/layout/BackToTop";
import ConsentBanner from "@/components/layout/ConsentBanner";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Snow from "@/components/layout/Snow";

export default function Layout() {
  return (
    <>
      <Header />
      <main>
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
