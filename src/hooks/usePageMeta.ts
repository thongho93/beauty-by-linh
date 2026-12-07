import { useEffect } from "react";
import { canonicalUrl, notFoundPage, type PageMeta } from "@/data/seo";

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

/** Holder <head> riktig når man bytter side uten å laste på nytt. */
export function usePageMeta(page: PageMeta) {
  useEffect(() => {
    document.title = page.title;
    setTag(
      'meta[name="description"]',
      element("meta", "name", "description"),
      "content",
      page.description,
    );

    if (page === notFoundPage) {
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
  }, [page]);
}
