import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./styles/globals.css";
import App from "./app/App.tsx";
import { notFoundPage, pages } from "./data/seo.ts";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

const path = window.location.pathname.replace(/(.)\/+$/, "$1");
const page = Object.values(pages).find((p) => p.path === path) ?? notFoundPage;

// Ta over den forhåndsrendrede HTML-en bare når den hører til denne adressen.
if (root.dataset.page === page.path) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
