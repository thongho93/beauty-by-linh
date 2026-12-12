// Det som er likt på alle språk: priser, lenker, adresser og bilder. Tekst ligger i src/i18n og content/sider.
// Priser, behandlingsnavn, adresse, telefon og åpningstider ligger i content/ og endres i
// skjemaene (.pages.yml). Prisene bør være de samme som hos Timma, der kundene bestiller.
import type { AltKey } from "@/i18n/nb";
import type { PageKey } from "@/i18n/routes";
import liftContent from "../../content/priser/loft-og-farge.json";
import newSetContent from "../../content/priser/nytt-sett.json";
import refillContent from "../../content/priser/pafyll.json";
import google from "../../content/google.json";
import salon from "../../content/salong.json";

export type ServiceId =
  | keyof typeof newSetContent
  | keyof typeof refillContent
  | keyof typeof liftContent;

type Treatment = {
  pris: number;
  minutter: number;
  navn: string;
  forklaring: string;
  navnEngelsk: string;
  forklaringEngelsk: string;
  skjult?: boolean;
  /** Navnet slik det står hos Timma på norsk og engelsk. Brukes i bestillingslenken. */
  timma: string;
  timmaEngelsk: string;
};

const treatments = { ...newSetContent, ...refillContent, ...liftContent } as Record<
  ServiceId,
  Treatment
>;
const idsIn = (group: object) => Object.keys(group) as ServiceId[];
const ids = idsIn(treatments);

/** Tillegg til en annen behandling. Prisen vises med + foran og teller ikke i «fra»-priser. */
const addOns: ServiceId[] = ["brownAddOn"];

/** Omtrentlig varighet i minutter slik Timma oppgir den. */
export const minutesOf = (id: ServiceId) => treatments[id].minutter;

export const isVisible = (id: ServiceId) => !treatments[id].skjult;

/** 1499 blir «1 499 kr». */
const formatPrice = (amount: number) => `${String(amount).replace(/\B(?=(\d{3})+$)/g, " ")} kr`;

export const price = Object.fromEntries(
  ids.map((id) => [id, (addOns.includes(id) ? "+" : "") + formatPrice(treatments[id].pris)]),
) as Record<ServiceId, string>;

/** Navn og kort forklaring til prislisten. */
export const priceTexts = (language: TimmaLanguage) =>
  Object.fromEntries(
    ids.map((id) => {
      const { navn, forklaring, navnEngelsk, forklaringEngelsk } = treatments[id];
      return [
        id,
        language === "en"
          ? { name: navnEngelsk, note: forklaringEngelsk }
          : { name: navn, note: forklaring },
      ];
    }),
  ) as Record<ServiceId, { name: string; note: string }>;

/** Språkene Timmas bestillingsside finnes på. */
export type TimmaLanguage = "nb" | "en";

const timmaPage = "https://bestill.timma.no/lashesbylinh";
const giftCardPage = "https://bestill.timma.no/giftcard/lashesbylinh";

export const timma: Record<TimmaLanguage, { serviceList: string; giftCard: string }> = {
  nb: { serviceList: `${timmaPage}#vipper`, giftCard: giftCardPage },
  en: {
    serviceList: `${timmaPage}?lang=en#lashes%2Feyebrows`,
    giftCard: `${giftCardPage}?lang=en`,
  },
};

// Tekstlenke: nettleseren ruller til og markerer navnet i Timma-listen.
// Finnes ikke navnet, vises toppen av listen. Ikke legg til #vipper her, da overstyrer Timma rullingen.
export function timmaService(id: ServiceId, language: TimmaLanguage) {
  const encode = (text: string) => encodeURIComponent(text).replace(/-/g, "%2D");
  const { timma: norwegian, timmaEngelsk, minutter } = treatments[id];
  const name = language === "en" ? timmaEngelsk : norwegian;
  // Det norske navnet på farging står også inne i løft-tjenesten, så varigheten skiller dem.
  const followedBy = id === "tint" && language === "nb" ? `~${minutter} min` : "";
  const suffix = followedBy ? `,-${encode(followedBy)}` : "";
  const query = language === "en" ? "?lang=en" : "";
  return `${timmaPage}${query}#:~:text=${encode(name)}${suffix}`;
}

const { gate, postnummer, sted, breddegrad, lengdegrad } = salon.adresse;
const city = `${postnummer} ${sted}`;
const phoneDigits = salon.telefon.replace(/ /g, "");

export const business = {
  name: "Lashes by Linh",
  street: gate,
  postalCode: postnummer,
  locality: sted,
  city,
  /** Opprinnelig fra Kartverkets adresseregister. */
  geo: { latitude: breddegrad, longitude: lengdegrad },
  timmaUrl: "https://timma.no/salong/lashes-by-linh",
  phone: salon.telefon,
  phoneHref: phoneDigits.startsWith("+") ? phoneDigits : `+47${phoneDigits}`,
  email: salon.epost,
  mapUrl: `https://maps.google.com/?q=${encodeURIComponent(`${gate}, ${city}`)
    .replace(/%20/g, "+")
    .replace(/%2C/g, ",")}`,
  instagramUrl: salon.instagram,
  reviewsUrl: {
    // Timmas egen omtaleside. Den vises tom når skjermen er 768 px eller bredere.
    narrow: "https://timma.no/salong/lashes-by-linh/ratings?numberOfRatings=100",
    // Salongsiden rullet til omtalene. Overskriften er norsk eller engelsk etter nettleserens
    // språk, og tallet er antallet Timma viser i listen, ikke det totale.
    wide: "https://timma.no/salong/lashes-by-linh#:~:text=Omtaler%20(100)&text=Reviews%20(100)",
  },
};

export const ratingCount = salon.antallOmtaler;

/** Snittet skrives med komma eller punktum i skjemaet. Hvert språk viser sin egen skrivemåte. */
export const ratingScore: Record<TimmaLanguage, string> = {
  nb: salon.snittKarakter.replace(".", ","),
  en: salon.snittKarakter.replace(",", "."),
};

/** Google-tallene og sitatene skrives inn i skjemaet. Ingenting hentes fra Google. */
export const googleReviews = {
  count: google.antallOmtaler,
  score: {
    nb: google.snittKarakter.replace(".", ","),
    en: google.snittKarakter.replace(",", "."),
  },
  url: google.lenke,
  quotes: (google.sitater ?? []) as { navn: string; norsk: string; engelsk: string }[],
};

export const cancellation: Record<TimmaLanguage, string> = {
  nb: salon.avbestilling.norsk,
  en: salon.avbestilling.engelsk,
};

/** Laveste og høyeste pris teller bare det som vises, uten tillegg. */
const amounts = (from: ServiceId[]) =>
  from.filter((id) => isVisible(id) && !addOns.includes(id)).map((id) => treatments[id].pris);
const lowest = (from: ServiceId[]) => formatPrice(Math.min(...amounts(from)));

export const lowestNewSetPrice = lowest(idsIn(newSetContent));
export const lowestLiftPrice = lowest(["lift", "liftTint"]);
export const highestPrice = formatPrice(Math.max(...amounts(ids)));
export const lowestPrice = lowest(ids);

/** Korteste og lengste tid for et nytt sett, av de som vises. */
const newSetMinutes = idsIn(newSetContent)
  .filter((id) => isVisible(id) && !addOns.includes(id))
  .map(minutesOf);
export const shortestNewSetMinutes = Math.min(...newSetMinutes);
export const longestNewSetMinutes = Math.max(...newSetMinutes);

/** Det bestillingslinjen nederst viser, etter hva man ser på. Uten service går den til hele listen. */
export const barOffers: Record<"nytt" | "pafyll" | "loft", { price: string; service?: ServiceId }> =
  {
    nytt: { price: lowestNewSetPrice },
    pafyll: { price: lowest(idsIn(refillContent)) },
    loft: { price: lowestLiftPrice, service: isVisible("lift") ? "lift" : "liftTint" },
  };

/** Bilder finnes som <src>.webp (`width` piksler bred) og <src>-640.webp. */
export type ImageFile = { src: string; width: number; height: number };
export type PhotoInfo = ImageFile & { altKey: AltKey };

// Bildene på forsiden og løftsiden er en del av designet. Galleriet har sin egen liste.

export const photos = {
  blueDense: { src: "/img/instagram/2", width: 1225, height: 606, altKey: "blueDense" },
  brownFull: { src: "/img/instagram/3", width: 1185, height: 678, altKey: "brownFull" },
  naturalCurl: { src: "/img/instagram/5", width: 1283, height: 417, altKey: "naturalCurl" },
  bothGrey: { src: "/img/galleri/1215", width: 1062, height: 391, altKey: "photo1215" },
} satisfies Record<string, PhotoInfo>;

export type PriceItem = {
  id: ServiceId;
  /** Omtrentlig varighet slik Timma oppgir den. */
  minutes: number;
};

export type PriceCategory = {
  key: "nytt" | "pafyll" | "loft";
  items: PriceItem[];
};

const category = (key: PriceCategory["key"], group: object): PriceCategory => ({
  key,
  items: idsIn(group)
    .filter(isVisible)
    .map((id) => ({ id, minutes: treatments[id].minutter })),
});

/** Behandlingene som vises, i samme rekkefølge som i filene. */
export const priceCategories: PriceCategory[] = [
  category("nytt", newSetContent),
  category("pafyll", refillContent),
  category("loft", liftContent),
];

export type LashStyle = {
  key: "klassisk" | "pluss" | "volum" | "mix" | "mega";
  newId: ServiceId;
  /** Utelatt når påfyllet er skjult. */
  refillId?: ServiceId;
  /** Antall extensions per egen vippe, gjentatt langs øyelokket. Brukes i tegningen. */
  fans: number[];
  strokeWidth: number;
};

const allStyles: LashStyle[] = [
  { key: "klassisk", newId: "classicNew", refillId: "classicRefill", fans: [1], strokeWidth: 3.2 },
  {
    key: "pluss",
    newId: "classicPlusNew",
    refillId: "classicPlusRefill",
    fans: [1],
    strokeWidth: 4.2,
  },
  { key: "volum", newId: "volumeNew", refillId: "volumeRefill", fans: [5], strokeWidth: 1.5 },
  { key: "mix", newId: "mixNew", refillId: "mixRefill", fans: [1, 5], strokeWidth: 1.9 },
  { key: "mega", newId: "megaNew", refillId: "megaRefill", fans: [12], strokeWidth: 1 },
];

export const lashStyles = allStyles
  .filter((style) => isVisible(style.newId))
  .map((style) => ({
    ...style,
    refillId: style.refillId && isVisible(style.refillId) ? style.refillId : undefined,
  }));

export type ServiceItem = {
  key: "extensions" | "lift" | "tint";
  price: string;
  /** Vis «fra» foran prisen. */
  from: boolean;
  /** Kvadratisk utsnitt med øyet midt i, siden det vises som en sirkel. */
  thumb: string;
  page: PageKey;
  query?: string;
};

const allServices: ServiceItem[] = [
  {
    key: "extensions",
    price: lowestNewSetPrice,
    from: true,
    thumb: "/img/rund/extensions.webp",
    page: "vippeextensions",
  },
  {
    key: "lift",
    price: lowestLiftPrice,
    from: true,
    thumb: "/img/rund/loft.webp",
    page: "vippeloft",
  },
  {
    key: "tint",
    price: price.tint,
    from: false,
    thumb: "/img/rund/farge.webp",
    page: "priser",
    query: "?vis=loft",
  },
];

export const services = allServices.filter(
  (service) => service.key !== "tint" || isVisible("tint"),
);

/** Omtalene fra Timma. Selve teksten (og oversettelsen) ligger i src/i18n. */
export const expectations = [
  { id: "gentle", name: "Tina M" },
  { id: "explained", name: "Jullia" },
  { id: "lasting", name: "Tanja C" },
] as const;

export const reviews = [
  { id: "veronica", name: "Veronica" },
  { id: "katie", name: "Katie H" },
  { id: "anniken", name: "Anniken B" },
  { id: "tanja", name: "Tanja C" },
  { id: "tien", name: "Tien T" },
  { id: "hanne", name: "Hanne K" },
] as const;
