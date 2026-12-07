import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./styles/globals.css";
import App from "./app/App.tsx";
import { pageMeta } from "./data/seo.ts";
import { matchPath } from "./i18n/routes.ts";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

const { page, lang } = matchPath(window.location.pathname);

// Ta over den forhåndsrendrede HTML-en bare når den hører til denne adressen.
if (root.dataset.page === pageMeta(page, lang).path) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
