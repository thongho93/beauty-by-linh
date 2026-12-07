// Prisene er hentet fra Timma (bestill.timma.no/lashesbylinh) 7. desember 2026.
// Timma er der kundene bestiller, så endringer der må også gjøres her.
const price = {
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

const timmaPage = "https://bestill.timma.no/lashesbylinh";

// Tekstlenke: nettleseren ruller til og markerer navnet i Timma-listen.
// Navnene må være skrevet som hos Timma. Finnes ikke navnet, vises toppen av listen.
// Ikke legg til #vipper her, da overstyrer Timma rullingen.
function timmaService(name: string, followedBy?: string) {
  const encode = (text: string) => encodeURIComponent(text).replace(/-/g, "%2D");
  const suffix = followedBy ? `,-${encode(followedBy)}` : "";
  return `${timmaPage}#:~:text=${encode(name)}${suffix}`;
}

const link = {
  classicNew: timmaService("Vippe extensions, nytt sett (klassisk)"),
  classicPlusNew: timmaService("Vippe extensions, nytt sett klassisk pluss"),
  volumeNew: timmaService("Vippe extensions, nytt sett Volum 2D-8D"),
  mixNew: timmaService("Vippe extensions, nytt sett mix - wispy"),
  megaNew: timmaService("Vippe extensions, Nytt sett Mega Volum"),
  brownAddOn: timmaService("Vipper Extensions nytt sett klassisk/volum/mix med brune vipper"),
  classicRefill: timmaService("Vippe extensions påfyll (klassisk) under 3uker"),
  classicPlusRefill: timmaService("Vippe extensions påfyll klassisk pluss"),
  volumeRefill: timmaService("Vippe extensions påfyll volum under 3uker"),
  mixRefill: timmaService("Vippe extensions påfyll wispy eller mix under 3uker"),
  megaRefill: timmaService("Vippe extensions påfyll, Mega Volum"),
  quickClassic: timmaService("Rask påfyll under 2uker (klassisk)"),
  quickVolume: timmaService("Rask påfyll under 2uker (volum, mix, wispy)"),
  lift: timmaService("Vippeløft"),
  liftTint: timmaService("Permanent vippeløft og farging av vipper"),
  // Navnet står også inne i løft-tjenesten over, så varigheten skiller dem.
  tint: timmaService("Farging av vipper", "~30 min"),
  removal: timmaService("Fjerning av vippe extensions"),
};

export const business = {
  name: "Lashes by Linh",
  street: "Fyrstikkbakken 14C",
  postalCode: "0667",
  locality: "Oslo",
  city: "0667 Oslo",
  /** Fra Kartverkets adresseregister. */
  geo: { latitude: 59.90961, longitude: 10.82474 },
  timmaUrl: "https://timma.no/salong/lashes-by-linh",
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
  serviceListUrl: `${timmaPage}#vipper`,
};

/** Beløp, levering og gyldighet slik Timmas gavekortbutikk oppgir det. */
export const giftCard = {
  url: "https://bestill.timma.no/giftcard/lashesbylinh",
  text: "Velg beløpet selv. Gavekortet kommer som PDF på e-post og gjelder i 12 måneder.",
};

/** Det bestillingslinjen nederst viser, etter hva man ser på. */
export const barOffers = {
  nytt: { label: "Nytt sett", price: price.classicNew, href: business.serviceListUrl },
  pafyll: { label: "Påfyll", price: price.quickClassic, href: business.serviceListUrl },
  loft: { label: "Vippeløft", price: price.lift, href: link.lift },
};

export const rating = { score: "5,0", count: 329 };

export const lowestNewSetPrice = price.classicNew;
export const lowestLiftPrice = price.lift;
export const highestPrice = price.megaNew;
export const lowestPrice = price.tint;

/** Gangtid og linjer hentet fra Entur 7. desember 2026. */
export const directions = [
  "T-bane: Hellerud (linje 2 og 3), ca. 6 minutter å gå",
  "Buss: 66 og 76 til Klosterheim, ca. 8 minutter å gå",
  "Tog: L1 til Bryn stasjon, ca. 11 minutter å gå",
];

/** Bilder finnes som <src>.webp (1300 px bred) og <src>-640.webp. */
export type PhotoInfo = { src: string; width: number; height: number; alt: string };

export const photos = {
  brownWinged: {
    src: "/img/instagram/1",
    width: 1300,
    height: 1380,
    alt: "Brunt øye med vippeextensions som er lengst ytterst, satt av Linh",
  },
  blueDense: {
    src: "/img/instagram/2",
    width: 1300,
    height: 1426,
    alt: "Blått øye med tette, buede vippeextensions",
  },
  brownFull: {
    src: "/img/instagram/3",
    width: 1300,
    height: 1372,
    alt: "Brunt øye med lange, fyldige vippeextensions",
  },
  brownAiry: {
    src: "/img/instagram/4",
    width: 1300,
    height: 1555,
    alt: "Brunt øye med lange, luftige vippeextensions",
  },
  naturalCurl: {
    src: "/img/instagram/5",
    width: 1300,
    height: 726,
    alt: "Brune øyne med naturlige vipper bøyd oppover",
  },
  naturalDark: {
    src: "/img/instagram/6",
    width: 1300,
    height: 805,
    alt: "Lysebrune øyne med mørke, bøyde vipper",
  },
  blueLong: {
    src: "/img/lashes-by-linh-1",
    width: 1300,
    height: 1300,
    alt: "Blått øye med lange vippeextensions",
  },
} satisfies Record<string, PhotoInfo>;

export const refillPolicy =
  "Påfyll gjelder bare vipper satt her. Har du vipper fra en annen salong, fjerner vi dem og setter et nytt sett.";

export type PriceItem = {
  name: string;
  note: string;
  price: string;
  href: string;
  /** Omtrentlig varighet slik Timma oppgir den. */
  duration: string;
};

export type PriceCategory = {
  id: string;
  key: "nytt" | "pafyll" | "loft";
  title: string;
  intro: string;
  items: PriceItem[];
};

export const priceCategories: PriceCategory[] = [
  {
    id: "vipperextensions-nytt-sett",
    key: "nytt",
    title: "Nytt sett",
    intro: "Første gang, eller etter at gamle vipper er fjernet.",
    items: [
      {
        name: "Klassisk",
        note: "Naturlig",
        price: price.classicNew,
        href: link.classicNew,
        duration: "1 t 15 min",
      },
      {
        name: "Klassisk pluss",
        note: "Litt fyldigere",
        price: price.classicPlusNew,
        href: link.classicPlusNew,
        duration: "1 t 30 min",
      },
      {
        name: "Volum 2D–8D",
        note: "Fyldig og myk",
        price: price.volumeNew,
        href: link.volumeNew,
        duration: "1 t 30 min",
      },
      {
        name: "Mix / wispy",
        note: "Luftig med spisser",
        price: price.mixNew,
        href: link.mixNew,
        duration: "1 t 30 min",
      },
      {
        name: "Mega volum",
        note: "Mest fylde",
        price: price.megaNew,
        href: link.megaNew,
        duration: "2 t",
      },
      {
        name: "Brune vipper",
        note: "Tillegg til nytt sett",
        price: price.brownAddOn,
        href: link.brownAddOn,
        duration: "5 min",
      },
    ],
  },
  {
    id: "pafyll-og-vedlikehold",
    key: "pafyll",
    title: "Påfyll",
    intro: "Kom tilbake innen 2–3 uker for å holde settet fyldig.",
    items: [
      {
        name: "Klassisk",
        note: "Under 3 uker",
        price: price.classicRefill,
        href: link.classicRefill,
        duration: "1 t 15 min",
      },
      {
        name: "Klassisk pluss",
        note: "Under 3 uker",
        price: price.classicPlusRefill,
        href: link.classicPlusRefill,
        duration: "1 t 20 min",
      },
      {
        name: "Volum",
        note: "Under 3 uker",
        price: price.volumeRefill,
        href: link.volumeRefill,
        duration: "1 t 15 min",
      },
      {
        name: "Mix / wispy",
        note: "Under 3 uker",
        price: price.mixRefill,
        href: link.mixRefill,
        duration: "1 t 15 min",
      },
      {
        name: "Mega volum",
        note: "2–3 uker",
        price: price.megaRefill,
        href: link.megaRefill,
        duration: "2 t",
      },
      {
        name: "Rask påfyll klassisk",
        note: "Under 2 uker",
        price: price.quickClassic,
        href: link.quickClassic,
        duration: "45 min",
      },
      {
        name: "Rask påfyll volum, mix",
        note: "Under 2 uker",
        price: price.quickVolume,
        href: link.quickVolume,
        duration: "1 t",
      },
    ],
  },
  {
    id: "vippeloft-og-tillegg",
    key: "loft",
    title: "Løft og farge",
    intro: "For dine egne vipper. Løftet holder omtrent 4–8 uker.",
    items: [
      {
        name: "Vippeløft",
        note: "Bøy uten farge",
        price: price.lift,
        href: link.lift,
        duration: "1 t",
      },
      {
        name: "Vippeløft med farging",
        note: "Bøy og farge",
        price: price.liftTint,
        href: link.liftTint,
        duration: "1 t",
      },
      {
        name: "Farging av vipper",
        note: "Bare farge",
        price: price.tint,
        href: link.tint,
        duration: "30 min",
      },
      {
        name: "Fjerning av extensions",
        note: "Skånsom fjerning",
        price: price.removal,
        href: link.removal,
        duration: "25 min",
      },
    ],
  },
];

export type LashStyle = {
  key: string;
  name: string;
  description: string;
  newPrice: string;
  refillPrice: string;
  /** Nytt sett i denne stilen hos Timma. */
  href: string;
  /** Antall extensions per egen vippe, gjentatt langs øyelokket. Brukes i tegningen. */
  fans: number[];
  strokeWidth: number;
};

export const lashStyles: LashStyle[] = [
  {
    key: "klassisk",
    name: "Klassisk",
    description:
      "Én extension på hver av dine egne vipper. Gir lengde og definisjon uten å se pyntet ut.",
    newPrice: price.classicNew,
    href: link.classicNew,
    refillPrice: price.classicRefill,
    fans: [1],
    strokeWidth: 3.2,
  },
  {
    key: "volum",
    name: "Volum",
    description: "En tynn vifte på 2–8 extensions per vippe. Fyldigere, men fortsatt mykt.",
    newPrice: price.volumeNew,
    href: link.volumeNew,
    refillPrice: price.volumeRefill,
    fans: [5],
    strokeWidth: 1.5,
  },
  {
    key: "mix",
    name: "Mix / wispy",
    description:
      "Vi veksler mellom enkle vipper og vifter. Gir et luftig uttrykk med tydelige spisser.",
    newPrice: price.mixNew,
    href: link.mixNew,
    refillPrice: price.mixRefill,
    fans: [1, 5],
    strokeWidth: 1.9,
  },
  {
    key: "mega",
    name: "Mega volum",
    description: "Opptil 20 ultratynne extensions per vippe. Det fyldigste uttrykket.",
    newPrice: price.megaNew,
    href: link.megaNew,
    refillPrice: price.megaRefill,
    fans: [12],
    strokeWidth: 1,
  },
];

export type ServiceItem = {
  title: string;
  summary: string;
  description: string;
  priceLabel: string;
  photo: PhotoInfo;
  imgPosition: string;
  href: string;
};

export const services: ServiceItem[] = [
  {
    title: "Vippeextensions",
    summary: "Fire stiler, fra naturlig til fyldig",
    description:
      "Fyldige vipper tilpasset øyet ditt, fra naturlig volumøkning til dramatisk effekt.",
    priceLabel: `fra ${price.classicNew}`,
    photo: photos.brownFull,
    imgPosition: "center",
    href: "/vippeextensions",
  },
  {
    title: "Vippeløft",
    summary: "Løfter dine egne vipper i 4–8 uker",
    description:
      "Løfter og krummer dine naturlige vipper for en åpen, frisk effekt uten extensions.",
    priceLabel: `fra ${price.lift}`,
    photo: photos.naturalCurl,
    imgPosition: "25% center",
    href: "/vippeloft",
  },
  {
    title: "Farging av vipper",
    summary: "Definert blikk uten maskara",
    description: "Gir vippene dybde og farge, slik at du slipper maskara til hverdags.",
    priceLabel: price.tint,
    photo: photos.naturalDark,
    imgPosition: "25% center",
    href: "/priser?vis=loft",
  },
];

// Bildene har ingen stilnavn her. De gamle merkelappene stemte ikke med bildene.
export const galleryPhotos: PhotoInfo[] = [
  photos.brownWinged,
  photos.blueDense,
  photos.brownFull,
  photos.brownAiry,
  photos.naturalCurl,
  photos.blueLong,
  photos.naturalDark,
];

export type Review = { name: string; service: string; text: string };

export const featuredReviews: Review[] = [
  {
    name: "Anniken B",
    service: "vippeløft og farging",
    text: "Alltid 10/10. Vil ikke dra noe annet sted.",
  },
  {
    name: "Veronica",
    service: "volum påfyll",
    text: "Har prøvd mange i Oslo, men ikke vært fornøyd. Heldigvis fant jeg Linh som var utrolig flink.",
  },
  {
    name: "Tina M",
    service: "volum, nytt sett",
    text: "Lin var så forsiktig og bevegde seg rolig at jeg ikke merket noe til napping i vippene.",
  },
];

export const moreReviews: Review[] = [
  {
    name: "Jullia",
    service: "mega volum, nytt sett",
    text: "Hun er veldig nøye og forklarer alt grundig på forhånd, noe som gjør at man føler seg trygg. Resultatet ble helt fantastisk, mye bedre enn jeg hadde forventet. Jeg fikk også en ekstra vippbørste i gave, og hun er alltid smilende og hyggelig. Linh er virkelig til å stole på.",
  },
  {
    name: "Hanne K",
    service: "påfyll wispy/mix",
    text: "Linh er en veldig behagelig og dyktig vippedesigner, jeg er alltid fornøyd når jeg har vært hos henne.",
  },
  {
    name: "Tien T",
    service: "klassisk, nytt sett",
    text: "Mitt favoritt sted å dra til når jeg skal ta vipper. Lin er kjempe flink å klare og alltid å ordne vippene mine selv om de er kjempe svake og gi meg gode råd!",
  },
  {
    name: "Katie H",
    service: "klassisk, nytt sett",
    text: "Har vært fast kunde her nesten et år og like fornøyd hver gang. Like serviceinnstilt og hyggelig prat.. ikke minst fine vipper når man går ut av døra.. Vi sees!",
  },
  {
    name: "Tanja C",
    service: "volum påfyll",
    text: "Min faste vippeteknikker i ett år nå, utrolig nøye, rask, og kvalitets levering på vippene som varer lenge og ser nydelig ut fortsatt når det nærmer seg påfyll! Alltid superflink med å levere akkurat det jeg ønsker.",
  },
  {
    name: "Tanja C",
    service: "påfyll volum eller mix",
    text: "Linh er seriøst den flinkeste vippeteknikeren jeg har vært hos, hun er super fleksibel med timene, utøver en kjempenøye jobb og vippene varer lenge! Alltid super fornøyd med resultatet.",
  },
];

export const treatmentSteps = [
  {
    title: "Konsultasjon",
    text: "Vi kartlegger ønskene dine og vippenes tilstand, og anbefaler stil og lengde.",
  },
  {
    title: "Forberedelse",
    text: "Øynene renses, og de nedre vippene tapes forsiktig for å holde dem unna.",
  },
  {
    title: "Påsetting",
    text: "Extensions festes én og én på dine egne vipper med medisinsk godkjent lim.",
  },
  {
    title: "Tørking og avslutning",
    text: "Limet tørker, du ser resultatet og får tips til stell hjemme.",
  },
];

export const faqs = [
  {
    q: "Hvor lenge varer vippeextensions?",
    a: "Vanligvis 3–5 uker, avhengig av vippenes vekstsyklus og stell. Vi anbefaler påfyll hver 2.–3. uke.",
  },
  {
    q: "Skader extensions mine egne vipper?",
    a: "Nei. Utført med riktige produkter og riktig teknikk er vippeextensions trygge for dine egne vipper.",
  },
  {
    q: "Kan jeg bruke maskara på extensions?",
    a: "Vi anbefaler det ikke, fordi maskara kan bryte ned limet. Settet gir allerede en fylt effekt.",
  },
  { q: "Tar dere påfyll fra andre salonger?", a: refillPolicy },
];

/** Fakta om varighet og tid er hentet fra tjenestene hos Timma. */
export const liftFaqs = [
  {
    q: "Hvor lenge holder et vippeløft?",
    a: "Omtrent 4–8 uker.",
  },
  {
    q: "Hvor lang tid tar behandlingen?",
    a: "Sett av omtrent 1 time.",
  },
  {
    q: "Kan jeg få farget vippene samtidig?",
    a: `Ja. Vippeløft med farging koster ${price.liftTint}, mot ${price.lift} uten farge.`,
  },
  {
    q: "Hva er forskjellen på vippeløft og vippeextensions?",
    a: "Vippeløft bøyer dine egne vipper oppover. Med vippeextensions festes det nye vipper på dine egne, som gir mer lengde og fylde, og de trenger påfyll hver 2.–3. uke.",
  },
];
