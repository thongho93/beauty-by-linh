import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import FinnMeg from "@/pages/FinnMeg";
import Galleri from "@/pages/Galleri";
import HomePage from "@/pages/HomePage";
import NotFound from "@/pages/NotFound";
import Priser from "@/pages/Priser";
import Tjenester from "@/pages/Tjenester";
import VippeextensionsPage from "@/pages/VippeextensionsPage";
import VippeloftPage from "@/pages/VippeloftPage";

function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document
      .getElementById(hash.slice(1))
      ?.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth", block: "start" });
  }, [pathname, hash]);

  return null;
}

/** Uten router, slik at forhåndsrendringen kan bruke sin egen. */
export function AppRoutes() {
  return (
    <>
      <ScrollToHash />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/tjenester" element={<Tjenester />} />
          <Route path="/priser" element={<Priser />} />
          <Route path="/galleri" element={<Galleri />} />
          <Route path="/vippeextensions" element={<VippeextensionsPage />} />
          <Route path="/vippeloft" element={<VippeloftPage />} />
          <Route path="/finn-meg" element={<FinnMeg />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
