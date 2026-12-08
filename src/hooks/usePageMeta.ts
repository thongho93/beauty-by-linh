import { useEffect } from "react";
import { alternates, canonicalUrl, pageMeta } from "@/data/seo";
import { useI18n } from "@/i18n";
import type { PageKey } from "@/i18n/routes";

function setTag(selector: string, create: () => HTMLElement, attribute: string, value: string) {
  const element = document.head.querySelector(selector) ?? document.head.appendChild(create());
  element.setAttribute(attribute, value);
}

function element(tag: string, name: string, value: string) {
  return () => {
    const created = document.createElement(tag);
    created.setAttribute(name, value);
    return created;
  };
}

/** Holder <head> og språket riktig når man bytter side uten å laste på nytt. */
export function usePageMeta(key: PageKey | null) {
  const { lang } = useI18n();

  useEffect(() => {
    const page = pageMeta(key, lang);
    document.documentElement.lang = lang;
    document.title = page.title;
    // Samme valg som i scripts/prerender.mjs: engelsk side gir engelsk ikon på hjemskjermen.
    document.head
      .querySelector('link[rel="manifest"]')
      ?.setAttribute("href", lang === "en" ? "/app-en.webmanifest" : "/app.webmanifest");
    setTag(
      'meta[name="description"]',
      element("meta", "name", "description"),
      "content",
      page.description,
    );
    document.head.querySelectorAll('link[rel="alternate"]').forEach((link) => link.remove());

    if (!key) {
      setTag('meta[name="robots"]', element("meta", "name", "robots"), "content", "noindex");
      document.head.querySelector('link[rel="canonical"]')?.remove();
      return;
    }

    document.head.querySelector('meta[name="robots"]')?.remove();
    setTag(
      'link[rel="canonical"]',
      element("link", "rel", "canonical"),
      "href",
      canonicalUrl(page),
    );
    for (const { hreflang, href } of alternates(key)) {
      const link = document.head.appendChild(element("link", "rel", "alternate")());
      link.setAttribute("hreflang", hreflang);
      link.setAttribute("href", href);
    }
  }, [key, lang]);
}
