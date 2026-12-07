import { useLocation } from "react-router-dom";
import { en } from "./en";
import { languages, type Lang } from "./languages";
import { nb, type Dictionary } from "./nb";
import { matchPath, routes, type PageKey } from "./routes";

export const dictionaries: Record<Lang, Dictionary> = { nb, en };

/** Språket følger adressen: alt under /en er engelsk. */
export function useI18n() {
  const { pathname } = useLocation();
  const { lang, page } = matchPath(pathname);

  return {
    lang,
    /** Siden man står på, eller null når adressen ikke finnes. */
    page,
    t: dictionaries[lang],
    timmaLanguage: languages[lang].timma,
    path: (key: PageKey) => routes[key][lang],
  };
}
