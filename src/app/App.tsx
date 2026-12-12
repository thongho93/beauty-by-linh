import { useEffect, useRef, type ReactElement } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import { langs } from "@/i18n/languages";
import { matchPath, pageKeys, routes, type PageKey } from "@/i18n/routes";
import Kontakt from "@/pages/Kontakt";
import Galleri from "@/pages/Galleri";
import HomePage from "@/pages/HomePage";
import NotFound from "@/pages/NotFound";
import Priser from "@/pages/Priser";
import Tjenester from "@/pages/Tjenester";
import VippeextensionsPage from "@/pages/VippeextensionsPage";
import VippeloftPage from "@/pages/VippeloftPage";

const elements: Record<PageKey, ReactElement> = {
  home: <HomePage />,
  tjenester: <Tjenester />,
  vippeextensions: <VippeextensionsPage />,
  vippeloft: <VippeloftPage />,
  priser: <Priser />,
  kontakt: <Kontakt />,
  galleri: <Galleri />,
};

function ScrollToHash() {
  const { pathname, hash } = useLocation();
  // Samme side på et annet språk regnes ikke som ny side, så man blir stående der man var.
  const page = matchPath(pathname).page ?? pathname;
  const previous = useRef(page);

  useEffect(() => {
    const changed = previous.current !== page;
    previous.current = page;

    if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
      // Skjermlesere og tastatur får med seg at siden er byttet. Venter til mobilmenyen er
      // lukket, ellers setter den fokus tilbake på menyknappen.
      if (changed) {
        window.setTimeout(() => {
          const heading = document.querySelector<HTMLElement>("main h1");
          if (!heading) return;
          heading.tabIndex = -1;
          heading.focus({ preventScroll: true });
        });
      }
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document
      .getElementById(hash.slice(1))
      ?.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth", block: "start" });
  }, [page, hash]);

  return null;
}

/** Uten router, slik at forhåndsrendringen kan bruke sin egen. */
export function AppRoutes() {
  return (
    <>
      <ScrollToHash />
      <Routes>
        <Route element={<Layout />}>
          {langs.flatMap((lang) =>
            pageKeys.map((key) => (
              <Route key={routes[key][lang]} path={routes[key][lang]} element={elements[key]} />
            )),
          )}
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
