import type { TimmaLanguage } from "@/data/siteContent";

type Language = {
  /** Navnet på språket, på språket selv. */
  name: string;
  /** Kort merkelapp i språkbytteren. */
  short: string;
  /** Først i adressen. Tom for hovedspråket. */
  prefix: string;
  ogLocale: string;
  /** Språket bestillingssidene hos Timma åpnes på. */
  timma: TimmaLanguage;
};

/**
 * Nytt språk: legg det til her, gi hver side en adresse i routes.ts og lag en tekstfil
 * etter mal av en.ts. TypeScript sier fra om noe mangler.
 */
export const languages = {
  nb: { name: "Norsk", short: "NO", prefix: "", ogLocale: "nb_NO", timma: "nb" },
  en: { name: "English", short: "EN", prefix: "/en", ogLocale: "en_GB", timma: "en" },
} satisfies Record<string, Language>;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = "nb";

export const langs = Object.keys(languages) as Lang[];
