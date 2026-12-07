// Brukes bare av scripts/prerender.mjs når siden bygges.
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { AppRoutes } from "@/app/App";

export { allPages, alternates, canonicalUrl, renderHead, siteUrl } from "@/data/seo";

export function render(path: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
  );
}
