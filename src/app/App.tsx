import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import Galleri from "@/pages/Galleri";
import HomePage from "@/pages/HomePage";
import Priser from "@/pages/Priser";
import Tjenester from "@/pages/Tjenester";
import VippeextensionsPage from "@/pages/VippeextensionsPage";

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

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/tjenester" element={<Tjenester />} />
          <Route path="/priser" element={<Priser />} />
          <Route path="/galleri" element={<Galleri />} />
          <Route path="/vippeextensions" element={<VippeextensionsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
