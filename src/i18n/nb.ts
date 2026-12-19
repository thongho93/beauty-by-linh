// All norsk tekst. Denne filen er malen: de andre språkene må ha nøyaktig de samme feltene.
// Overskrifter, innledninger, spørsmål og svar og behandlingsbeskrivelser ligger i
// content/sider og endres i skjemaene. De hentes inn via pageTexts().
import { pageTexts, withHomeFaqs } from "@/data/pageTexts";
import {
  barOffers,
  business,
  cancellation,
  isVisible,
  lowestLiftPrice,
  longestNewSetMinutes,
  lowestNewSetPrice,
  minutesOf,
  price,
  priceTexts,
  shortestNewSetMinutes,
} from "@/data/siteContent";

const texts = pageTexts("nb");

/** For eksempel «1 t 15 min». */
const formatDuration = (minutes: number) =>
  [minutes >= 60 ? `${Math.floor(minutes / 60)} t` : "", minutes % 60 ? `${minutes % 60} min` : ""]
    .filter(Boolean)
    .join(" ");

const removalFaq = isVisible("removal")
  ? [
      {
        q: "Hva om jeg vil fjerne extensions?",
        a: `La oss fjerne dem, så du ikke river ut dine egne vipper. Fjerning koster ${price.removal} og tar omtrent ${formatDuration(minutesOf("removal"))}.`,
      },
    ]
  : [];

export const nb = {
  common: {
    book: "Se ledige timer",
    from: (amount: string) => `fra ${amount}`,
    instagram: "Se mer på Instagram",
    tapToBook: "Trykk på en behandling for å bestille.",
    faqHeading: "Vanlige spørsmål",
  },

  banner: {
    label: "Melding fra salongen",
    close: "Lukk meldingen",
  },

  nav: {
    skip: "Hopp til innhold",
    snow: "Snøfall",
    snowOff: "Slå av snøen",
    snowOn: "Slå på snøen",
    home: "Hjem",
    extensions: "Vippeextensions",
    lift: "Vippeløft",
    prices: "Priser",
    gallery: "Galleri",
    contact: "Kontakt",
    mainMenu: "Hovedmeny",
    menu: "Meny",
    toTop: "Til toppen",
    openMenu: "Åpne meny",
    closeMenu: "Lukk meny",
    logo: "Lashes by Linh, til forsiden",
    language: "Språk",
  },

  install: {
    title: "Legg til på hjemskjermen",
    summary: "Så er timebestillingen ett trykk unna",
    openInBrowser: "Trykk ⋯ og åpne siden i nettleseren din",
    ios: [
      "Trykk del-knappen i nettleseren (den kan ligge bak ⋯)",
      "Velg «Legg til på Hjem-skjerm»",
      "Trykk «Legg til»",
    ],
    android: [
      "Trykk ⋮ øverst i nettleseren",
      "Velg «Legg til på startskjermen» eller «Installer app»",
      "Bekreft",
    ],
    button: "Legg til nå",
  },

  /** Tittel og beskrivelse i søketreff og når siden deles. */
  meta: {
    home: {
      title: "Lashes by Linh | Øyevipper, vippeextensions og vippeløft i Oslo",
      description: `Øyevipper hos Linh på ${business.street}, Bryn i Oslo: vippeextensions fra ${lowestNewSetPrice} og vippeløft fra ${lowestLiftPrice}. Se priser og bestill time.`,
    },
    tjenester: {
      title: "Vippebehandlinger på Bryn i Oslo | Lashes by Linh",
      description:
        "Vippeextensions, vippeløft og farging av øyevipper hos Linh på Bryn i Oslo. Se hva som passer deg, hva det koster og hvor lenge det holder.",
    },
    vippeextensions: {
      title: `Vippeextensions og øyevipper i Oslo fra ${lowestNewSetPrice} | Lashes by Linh`,
      description: `Klassisk, klassisk pluss, volum, mix/wispy eller mega volum. Nytt sett fra ${lowestNewSetPrice} på Bryn i Oslo, med påfyll og fjerning. Se forskjellen og bestill time.`,
    },
    vippeloft: {
      title: `Vippeløft i Oslo fra ${lowestLiftPrice} | Lashes by Linh`,
      description: `Vippeløft (vippebøy) med eller uten farging på Bryn i Oslo, fra ${lowestLiftPrice}. Åpent blikk med dine egne øyevipper i omtrent 4–8 uker. Bestill time.`,
    },
    priser: {
      title: "Priser på vippeextensions og vippeløft i Oslo | Lashes by Linh",
      description: `Priser på nytt sett, påfyll, vippeløft og farging hos Lashes by Linh i Oslo. Nytt sett fra ${lowestNewSetPrice}. Se tid, avbestilling og gavekort.`,
    },
    kontakt: {
      title: "Kontakt og veibeskrivelse på Bryn, Oslo | Lashes by Linh",
      description: `${business.street}, ${business.city}. Reisevei med T-bane, buss og tog, og telefon eller SMS til Lashes by Linh.`,
    },
    galleri: {
      title: "Bilder av øyevipper, vippeextensions og vippeløft | Lashes by Linh",
      description:
        "Bilder og korte videoer av øyevipper med vippeextensions og vippeløft utført av Linh på Bryn i Oslo. Se stiler fra naturlig til fyldig og finn din favoritt.",
    },
    notFound: {
      title: "Siden finnes ikke | Lashes by Linh",
      description: "Siden du lette etter finnes ikke.",
    },
  },

  home: {
    ...texts.home,
    newSetFrom: `Nytt sett fra ${lowestNewSetPrice}.`,
    whatToDo: "Hva vil du gjøre?",
    allMedia: "Se flere bilder og videoer",
    seeMore: "Les mer",
    scrollDown: "Se mer",
    chooseStyle: "Velg stil",
  },

  homeFaq: {
    faqs: withHomeFaqs(
      texts.homeFaqs,
      isVisible("lift") && isVisible("classicNew")
        ? [
            {
              q: "Hvor lang tid tar det?",
              a: `Vippeløft tar omtrent ${formatDuration(minutesOf("lift"))}. Nytt sett vippeextensions tar fra ${formatDuration(shortestNewSetMinutes)} til ${formatDuration(longestNewSetMinutes)}, og påfyll tar kortere tid. Se alle tidene under Priser.`,
            },
          ]
        : [],
      removalFaq,
    ),
  },

  services: {
    ...texts.services,
    allPrices: "Se alle priser",
  },

  prices: {
    heading: texts.prices.heading,
    giftCard: "Gavekort",
    goodToKnow: "Godt å vite",
    cancellation: cancellation.nb,
    viaTimma: "Du bestiller og betaler gjennom Timma.",
    deposit: "Betal depositum",
    refillPolicy: texts.prices.refillPolicy,
    faqs: texts.prices.faqs,
    categories: texts.prices.categories,
    items: priceTexts("nb"),
    duration: formatDuration,
    details: (note: string, duration: string) => `${note}, ca. ${duration}`,
  },

  styles: {
    newSet: "Nytt sett",
    refill: "Påfyll",
    suitsLabel: "Passer for",
    lookLabel: "Uttrykk",
    timeLabel: "Tid",
    time: (duration: string) => `ca. ${duration}`,
    book: (name: string) => `Bestill ${name.toLowerCase()}`,
    /** Overskriften over hver stil. Alle stilene ligger i siden, så søkemotorene leser dem. */
    heading: (name: string) => `${name} vippeextensions`,
    drawing: (name: string) => `Tegning av ${name}: extensions i rosa, egne vipper i hvitt`,
    ...texts.styles,
  },

  extensionsPage: {
    ...texts.extensionsPage,
    faqs: [...texts.extensionsPage.faqs, ...removalFaq, ...texts.extensionsPage.closingFaqs],
    stylesHeading: "Velg stil på øyevippene dine",
    refillHeading: "Påfyll av vippeextensions",
    refill: `Vippene dine vokser og faller av naturlig, så settet trenger påfyll. Vi anbefaler påfyll innen 3 uker (mega volum innen 2–3 uker). Påfyll koster fra ${barOffers.pafyll.price}, og det gjelder bare vipper satt hos oss.`,
    removalHeading: "Fjerning av vippeextensions",
    removal: isVisible("removal")
      ? `Skal extensions av? La oss fjerne dem skånsomt, så du ikke river ut dine egne øyevipper. Fjerning koster ${price.removal} og tar omtrent ${formatDuration(minutesOf("removal"))}.`
      : "",
    localHeading: "Vippeextensions på Bryn, enkelt å nå fra hele Oslo",
    local: `Salongen ligger i ${business.street} på Bryn. Det er kort vei å gå fra Hellerud og Høyenhall T-bane, og det går buss og tog (Bryn stasjon) i nærheten. Gateparkering i nærheten er gratis, og garasje på stedet kan avtales med Linh. Se reisevei og åpningstider under.`,
  },

  /** Fakta om varighet og tid er hentet fra tjenestene hos Timma. */
  liftPage: {
    heading: texts.liftPage.heading,
    intro: texts.liftPage.intro,
    seeExtensions: "Vil du heller ha mer lengde og fylde? Se vippeextensions",
    faqs: texts.liftPage.faqs,
  },

  /** Beløp, levering og gyldighet slik Timmas gavekortbutikk oppgir det. */
  giftCard: {
    heading: texts.giftCard.heading,
    text: texts.giftCard.text,
    buy: "Kjøp gavekort",
  },

  bar: { nytt: "Nytt sett", pafyll: "Påfyll", loft: "Vippeløft" },

  reviews: {
    heading: texts.reviewsHeading,
    intro: texts.reviewsIntro,
    badge: "Toppvurdert på Timma 2026 av våre kunder",
    badge2025: "Toppvurdert på Timma 2025 av våre kunder",
    more: "Flere omtaler",
    previous: "Forrige omtaler",
    next: "Neste omtaler",
    all: (count: number) => `Les alle ${count} på Timma`,
    allGoogle: (count: number) => `Les alle ${count} på Google`,
    quote: (text: string) => `«${text}»`,
    /** Sier fra når omtalene er oversatt. Tom på norsk, som er originalspråket. */
    translated: "",
    /** Hva en ny kunde kan vente seg, hver med en omtale fra Timma som viser det. */
    expectations: {
      gentle: {
        title: "Skånsom behandling",
        service: "volum, nytt sett",
        text: "Lin var så forsiktig og bevegde seg rolig at jeg ikke merket noe til napping i vippene.",
      },
      explained: {
        title: "Alt forklart på forhånd",
        service: "mega volum, nytt sett",
        text: "Hun er veldig nøye og forklarer alt grundig på forhånd, noe som gjør at man føler seg trygg.",
      },
      lasting: {
        title: "Vipper som varer",
        service: "påfyll volum eller mix",
        text: "… hun er super fleksibel med timene, utøver en kjempenøye jobb og vippene varer lenge!",
      },
    },
    list: {
      veronica: {
        service: "volum påfyll",
        text: "Har prøvd mange i Oslo, men ikke vært fornøyd. Heldigvis fant jeg Linh som var utrolig flink.",
      },
      katie: {
        service: "klassisk, nytt sett",
        text: "Har vært fast kunde her nesten et år og like fornøyd hver gang. Like serviceinnstilt og hyggelig prat.. ikke minst fine vipper når man går ut av døra.. Vi sees!",
      },
      anniken: {
        service: "vippeløft og farging",
        text: "Alltid 10/10. Vil ikke dra noe annet sted.",
      },
      tanja: {
        service: "volum påfyll",
        text: "Min faste vippeteknikker i ett år nå, utrolig nøye, rask, og kvalitets levering på vippene som varer lenge og ser nydelig ut fortsatt når det nærmer seg påfyll! Alltid superflink med å levere akkurat det jeg ønsker.",
      },
      tien: {
        service: "klassisk, nytt sett",
        text: "Mitt favoritt sted å dra til når jeg skal ta vipper. Lin er kjempe flink å klare og alltid å ordne vippene mine selv om de er kjempe svake og gi meg gode råd!",
      },
      hanne: {
        service: "påfyll wispy/mix",
        text: "Linh er en veldig behagelig og dyktig vippedesigner, jeg er alltid fornøyd når jeg har vært hos henne.",
      },
    },
  },

  gallery: {
    /** To linjer på laptop, én på mobil. */
    heading: texts.galleryHeading,
    filters: { alle: "Alle", extensions: "Vippeextensions", loft: "Vippeløft" },
    choose: "Velg bilde",
    /** Brukes når et bilde ikke har fått egen beskrivelse. */
    describe: (eyes: string, loft: boolean) =>
      `${eyes} med ${loft ? "vippeløft" : "vippeextensions"}`,
    video: (treatment: string) => `${treatment}, video`,
    play: "Spill av videoen",
    stop: "Stopp videoen",
    eyes: {
      brown: "Brune øyne",
      darkBrown: "Mørkebrune øyne",
      lightBrown: "Lysebrune øyne",
      hazel: "Nøttebrune øyne",
      blue: "Blå øyne",
      blueGrey: "Blågrå øyne",
      grey: "Grå øyne",
      greyGreen: "Grågrønne øyne",
      green: "Grønne øyne",
    },
  },

  /** Beskrivelser av bildene, for skjermlesere og søk. */
  alt: {
    blueDense: "Blått øye med tette, buede vippeextensions",
    brownFull: "Brunt øye med lange, fyldige øyevipper",
    naturalCurl: "Brune øyne med naturlige vipper bøyd oppover",
    photo1215: "Blågrå øyne med buede vippeextensions",
  },

  contact: {
    heading: texts.contactHeading,
    hoursTitle: "Åpningstider",
    contactTitle: "Kontakt",
    days: { mon: "Mandag", fri: "Fredag", sat: "Lørdag", sun: "Søndag" },
    /** For eksempel «Mandag–lørdag». */
    dayRange: (from: string, to: string) => (from === to ? from : `${from}–${to.toLowerCase()}`),
    closed: "Stengt",
    openingHoursNote: "Åpningstidene er veiledende og kan avvike.",
    /** Gangtid og linjer hentet fra Entur 7. desember 2026. */
    directions: [
      { mode: "T-bane", stop: "Hellerud, linje 2 og 3", walk: "6 min" },
      { mode: "T-bane", stop: "Høyenhall, linje 1 og 4", walk: "6 min" },
      { mode: "Buss", stop: "Klosterheim, 66 og 76", walk: "8 min" },
      { mode: "Tog", stop: "Bryn stasjon, L1", walk: "11 min" },
    ],
    walkNote: "Omtrentlig gangtid til salongen",
    parking: [
      { mode: "Parkering", stop: "Gateparkering i nærheten", walk: "Gratis" },
      { mode: "Parkering", stop: "Garasje på stedet, avtales med Linh", walk: "30 kr/besøk" },
    ],
    route: "Veibeskrivelse",
    more: "Åpningstider og kontakt",
    map: {
      title: "Kart over hvor salongen ligger",
      show: "Vis kart",
      note: "Kartet kommer fra Google, som da får opplysninger om besøket ditt og kan lagre informasjonskapsler.",
    },
    sms: "Send SMS",
    call: (phone: string) => `Ring ${phone}`,
    formTitle: "Send en melding",
    name: "Navn",
    email: "E-post",
    message: "Melding",
    send: "Send melding",
    sending: "Sender…",
    missing: "Fyll ut navn, e-post og melding.",
    responseNote: "Vi svarer vanligvis innen ett døgn. Haster det, ring eller send SMS.",
    sent: "Takk! Meldingen er sendt. Vi svarer vanligvis innen ett døgn.",
    failed: (phone: string) =>
      `Meldingen ble ikke sendt fra nettsiden. Vi prøver å åpne e-postprogrammet ditt. Skjer det ingenting, send SMS til ${phone}.`,
    mailSubject: (name: string) => `Henvendelse fra ${name}`,
    mailBody: (name: string, email: string, message: string) =>
      `Fra: ${name}\nE-post: ${email}\n\n${message}`,
  },

  footer: {
    tagline: "Vippeextensions og vippeløft hos Linh på Bryn i Oslo.",
    menu: "Meny nederst",
    privacy: "Personvern",
    privacyText:
      "Meldinger fra skjemaet sendes via Netlify, som drifter nettsiden. Opplysningene brukes bare til å svare deg.",
    privacyAnalytics:
      "Dersom du samtykker, bruker vi Google Analytics til å analysere hvor mange som besøker nettsiden, hvordan de finner den og hva de klikker på, og vi viser et kart fra Google Maps. Google lagrer da informasjonskapsler på enheten din (Analytics i opptil to år), og kan behandle opplysningene utenfor EU/EØS. Uten samtykke lastes kartet bare dersom du trykker «Vis kart». Du kan når som helst endre eller trekke tilbake samtykket.",
    privacyRights: (email: string) =>
      `Lashes by Linh er ansvarlig for opplysningene. Be om innsyn eller sletting på ${email}. Du kan også klage til Datatilsynet.`,
    changeConsent: "Endre samtykke",
    allServices: "Alle behandlinger",
  },

  consent: {
    settings: "Endre valget om informasjonskapsler",
    close: "Lukk uten å endre",
    current: {
      granted: "Nå har du godtatt.",
      denied: "Nå har du avslått.",
    },
    label: "Samtykke til informasjonskapsler",
    title: "Samtykke til informasjonskapsler",
    short:
      "Vi vil bruke informasjonskapsler fra Google til statistikk (Analytics) og kart (Maps), bare hvis du samtykker.",
    text: "Vi ønsker å bruke informasjonskapsler fra Google for å analysere trafikken på nettsiden (Google Analytics) og vise kart til salongen (Google Maps). Disse lagres kun dersom du samtykker.",
    more: "Les mer om personvern",
    accept: "Godta",
    reject: "Avslå",
  },

  notFound: {
    heading: "Siden finnes ikke",
    text: "Adressen kan være skrevet feil, eller siden er flyttet.",
    home: "Til forsiden",
    prices: "Se prisene",
  },

  /** Navnet på prislisten i dataene søkemotorene leser. */
  offerCatalog: "Behandlinger",
};

export type Dictionary = typeof nb;
export type AltKey = keyof Dictionary["alt"];
export type EyeKey = keyof Dictionary["gallery"]["eyes"];
