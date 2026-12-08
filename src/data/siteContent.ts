// Det som er likt på alle språk: priser, lenker, adresser og bilder. All tekst ligger i src/i18n.
import type { AltKey } from "@/i18n/nb";
import type { PageKey } from "@/i18n/routes";

// Prisene er hentet fra Timma (bestill.timma.no/lashesbylinh) 7. desember 2026.
// Timma er der kundene bestiller, så endringer der må også gjøres her.
export const price = {
  classicNew: "799 kr",
  classicPlusNew: "899 kr",
  volumeNew: "999 kr",
  mixNew: "999 kr",
  megaNew: "1 499 kr",
  brownAddOn: "+20 kr",
  classicRefill: "699 kr",
  classicPlusRefill: "799 kr",
  volumeRefill: "899 kr",
  mixRefill: "899 kr",
  megaRefill: "1 299 kr",
  quickClassic: "599 kr",
  quickVolume: "799 kr",
  lift: "699 kr",
  liftTint: "799 kr",
  tint: "199 kr",
  removal: "199 kr",
};

export type ServiceId = keyof typeof price;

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

// Navnene må være skrevet som hos Timma på det språket. En liste betyr «navnet, fulgt av».
const timmaNames: Record<ServiceId, Record<TimmaLanguage, string | [string, string]>> = {
  classicNew: {
    nb: "Vippe extensions, nytt sett (klassisk)",
    en: "Lash Extensions (Classical)",
  },
  classicPlusNew: {
    nb: "Vippe extensions, nytt sett klassisk pluss",
    en: "Eyelash extensions, new Classic Plus set",
  },
  volumeNew: {
    nb: "Vippe extensions, nytt sett Volum 2D-8D",
    en: "Vippe extensions, nytt sett Volum",
  },
  mixNew: { nb: "Vippe extensions, nytt sett mix - wispy", en: "Lash Extensions (mix, wispy)" },
  megaNew: { nb: "Vippe extensions, Nytt sett Mega Volum", en: "Nytt sett Mega Volume" },
  brownAddOn: {
    nb: "Vipper Extensions nytt sett klassisk/volum/mix med brune vipper",
    en: "Choose brown laáhes (add-on service)",
  },
  classicRefill: {
    nb: "Vippe extensions påfyll (klassisk) under 3uker",
    en: "Infill (Classical)",
  },
  classicPlusRefill: {
    nb: "Vippe extensions påfyll klassisk pluss",
    en: "Eyelash extensions, refill Classic Plus set",
  },
  volumeRefill: {
    nb: "Vippe extensions påfyll volum under 3uker",
    en: "Lash extensions refill volume",
  },
  mixRefill: {
    nb: "Vippe extensions påfyll wispy eller mix under 3uker",
    en: "Infill (whispy or Mix)",
  },
  megaRefill: { nb: "Vippe extensions påfyll, Mega Volum", en: "Refill Mega Volume" },
  quickClassic: { nb: "Rask påfyll under 2uker (klassisk)", en: "Quick Infill (Classical)" },
  quickVolume: { nb: "Rask påfyll under 2uker (volum, mix, wispy)", en: "Quick Infill (Volume)" },
  lift: { nb: "Vippeløft", en: "Permanent lift of lashes" },
  liftTint: {
    nb: "Permanent vippeløft og farging av vipper",
    en: "Permanent lift & colouring of lashes",
  },
  // Navnet står også inne i løft-tjenesten over, så varigheten skiller dem.
  tint: { nb: ["Farging av vipper", "~30 min"], en: "Lash Tint" },
  removal: { nb: "Fjerning av vippe extensions", en: "Removal of Lash Extensions" },
};

// Tekstlenke: nettleseren ruller til og markerer navnet i Timma-listen.
// Finnes ikke navnet, vises toppen av listen. Ikke legg til #vipper her, da overstyrer Timma rullingen.
export function timmaService(id: ServiceId, language: TimmaLanguage) {
  const encode = (text: string) => encodeURIComponent(text).replace(/-/g, "%2D");
  const [name, followedBy] = [timmaNames[id][language]].flat();
  const suffix = followedBy ? `,-${encode(followedBy)}` : "";
  const query = language === "en" ? "?lang=en" : "";
  return `${timmaPage}${query}#:~:text=${encode(name)}${suffix}`;
}

export const business = {
  name: "Lashes by Linh",
  street: "Fyrstikkbakken 14C",
  postalCode: "0667",
  locality: "Oslo",
  city: "0667 Oslo",
  /** Fra Kartverkets adresseregister. */
  geo: { latitude: 59.90961, longitude: 10.82474 },
  timmaUrl: "https://timma.no/salong/lashes-by-linh",
  /** Samme tider som i Googles bedriftsprofil. Søndag er stengt. */
  openingHours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "10:00",
    closes: "20:00",
  },
  phone: "92 34 58 17",
  phoneHref: "+4792345817",
  email: "nguyentruclinh.hcm@gmail.com",
  mapUrl: "https://maps.google.com/?q=Fyrstikkbakken+14C,+0667+Oslo",
  instagramUrl: "https://www.instagram.com/lash_by_lin/",
  reviewsUrl: {
    // Timmas egen omtaleside. Den vises tom når skjermen er 768 px eller bredere.
    narrow: "https://timma.no/salong/lashes-by-linh/ratings?numberOfRatings=100",
    // Salongsiden rullet til omtalene. Overskriften er norsk eller engelsk etter nettleserens
    // språk, og tallet er antallet Timma viser i listen, ikke det totale.
    wide: "https://timma.no/salong/lashes-by-linh#:~:text=Omtaler%20(100)&text=Reviews%20(100)",
  },
};

/** Det bestillingslinjen nederst viser, etter hva man ser på. Uten service går den til hele listen. */
export const barOffers: Record<"nytt" | "pafyll" | "loft", { price: string; service?: ServiceId }> =
  {
    nytt: { price: price.classicNew },
    pafyll: { price: price.quickClassic },
    loft: { price: price.lift, service: "lift" },
  };

export const ratingCount = 329;

export const lowestNewSetPrice = price.classicNew;
export const lowestLiftPrice = price.lift;
export const highestPrice = price.megaNew;
export const lowestPrice = price.tint;

/** Bilder finnes som <src>.webp (`width` piksler bred) og <src>-640.webp. */
export type PhotoInfo = { src: string; width: number; height: number; altKey: AltKey };

export const photos = {
  brownWinged: { src: "/img/instagram/1", width: 1300, height: 1380, altKey: "brownWinged" },
  blueDense: { src: "/img/instagram/2", width: 1300, height: 1426, altKey: "blueDense" },
  brownFull: { src: "/img/instagram/3", width: 1300, height: 1372, altKey: "brownFull" },
  brownAiry: { src: "/img/instagram/4", width: 1300, height: 1555, altKey: "brownAiry" },
  naturalCurl: { src: "/img/instagram/5", width: 1300, height: 726, altKey: "naturalCurl" },
  naturalDark: { src: "/img/instagram/6", width: 1300, height: 805, altKey: "naturalDark" },
  blueLong: { src: "/img/lashes-by-linh-1", width: 1300, height: 1300, altKey: "blueLong" },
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

export const priceCategories: PriceCategory[] = [
  {
    key: "nytt",
    items: [
      { id: "classicNew", minutes: 75 },
      { id: "classicPlusNew", minutes: 90 },
      { id: "volumeNew", minutes: 90 },
      { id: "mixNew", minutes: 90 },
      { id: "megaNew", minutes: 120 },
      { id: "brownAddOn", minutes: 5 },
    ],
  },
  {
    key: "pafyll",
    items: [
      { id: "classicRefill", minutes: 75 },
      { id: "classicPlusRefill", minutes: 80 },
      { id: "volumeRefill", minutes: 75 },
      { id: "mixRefill", minutes: 75 },
      { id: "megaRefill", minutes: 120 },
      { id: "quickClassic", minutes: 45 },
      { id: "quickVolume", minutes: 60 },
    ],
  },
  {
    key: "loft",
    items: [
      { id: "lift", minutes: 60 },
      { id: "liftTint", minutes: 60 },
      { id: "tint", minutes: 30 },
      { id: "removal", minutes: 25 },
    ],
  },
];

export type LashStyle = {
  key: "klassisk" | "volum" | "mix" | "mega";
  newId: ServiceId;
  refillId: ServiceId;
  /** Antall extensions per egen vippe, gjentatt langs øyelokket. Brukes i tegningen. */
  fans: number[];
  strokeWidth: number;
};

export const lashStyles: LashStyle[] = [
  { key: "klassisk", newId: "classicNew", refillId: "classicRefill", fans: [1], strokeWidth: 3.2 },
  { key: "volum", newId: "volumeNew", refillId: "volumeRefill", fans: [5], strokeWidth: 1.5 },
  { key: "mix", newId: "mixNew", refillId: "mixRefill", fans: [1, 5], strokeWidth: 1.9 },
  { key: "mega", newId: "megaNew", refillId: "megaRefill", fans: [12], strokeWidth: 1 },
];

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

export const services: ServiceItem[] = [
  {
    key: "extensions",
    price: price.classicNew,
    from: true,
    thumb: "/img/rund/extensions.webp",
    page: "vippeextensions",
  },
  { key: "lift", price: price.lift, from: true, thumb: "/img/rund/loft.webp", page: "vippeloft" },
  {
    key: "tint",
    price: price.tint,
    from: false,
    thumb: "/img/rund/farge.webp",
    page: "priser",
    query: "?vis=loft",
  },
];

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
