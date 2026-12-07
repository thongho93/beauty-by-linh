import { defaultLang, langs, languages, type Lang } from "./languages";

export const routes = {
  home: { nb: "/", en: "/en" },
  tjenester: { nb: "/tjenester", en: "/en/services" },
  vippeextensions: { nb: "/vippeextensions", en: "/en/lash-extensions" },
  vippeloft: { nb: "/vippeloft", en: "/en/lash-lift" },
  priser: { nb: "/priser", en: "/en/prices" },
  kontakt: { nb: "/kontakt", en: "/en/contact" },
  galleri: { nb: "/galleri", en: "/en/gallery" },
} satisfies Record<string, Record<Lang, string>>;

export type PageKey = keyof typeof routes;

export const pageKeys = Object.keys(routes) as PageKey[];

/** Språk og side for en adresse. page er null når adressen ikke finnes. */
export function matchPath(pathname: string): { lang: Lang; page: PageKey | null } {
  const path = pathname.toLowerCase().replace(/(.)\/+$/, "$1");
  const lang =
    langs.find((code) => {
      const { prefix } = languages[code];
      return prefix !== "" && (path === prefix || path.startsWith(`${prefix}/`));
    }) ?? defaultLang;
  return { lang, page: pageKeys.find((key) => routes[key][lang] === path) ?? null };
}
