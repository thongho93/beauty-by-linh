// All norsk tekst. Denne filen er malen: de andre språkene må ha nøyaktig de samme feltene.
import { lowestLiftPrice, lowestNewSetPrice, price, type ServiceId } from "@/data/siteContent";

const refillPolicy =
  "Påfyll gjelder bare vipper satt her. Har du vipper fra en annen salong, fjerner vi dem og setter et nytt sett.";

type PriceText = { name: string; note: string };

const priceItems: Record<ServiceId, PriceText> = {
  classicNew: { name: "Klassisk", note: "Naturlig" },
  classicPlusNew: { name: "Klassisk pluss", note: "Litt fyldigere" },
  volumeNew: { name: "Volum 2D–8D", note: "Fyldig og myk" },
  mixNew: { name: "Mix / wispy", note: "Luftig med spisser" },
  megaNew: { name: "Mega volum", note: "Mest fylde" },
  brownAddOn: { name: "Brune vipper", note: "Tillegg til nytt sett" },
  classicRefill: { name: "Klassisk", note: "Under 3 uker" },
  classicPlusRefill: { name: "Klassisk pluss", note: "Under 3 uker" },
  volumeRefill: { name: "Volum", note: "Under 3 uker" },
  mixRefill: { name: "Mix / wispy", note: "Under 3 uker" },
  megaRefill: { name: "Mega volum", note: "2–3 uker" },
  quickClassic: { name: "Rask påfyll klassisk", note: "Under 2 uker" },
  quickVolume: { name: "Rask påfyll volum, mix", note: "Under 2 uker" },
  lift: { name: "Vippeløft", note: "Bøy uten farge" },
  liftTint: { name: "Vippeløft med farging", note: "Bøy og farge" },
  tint: { name: "Farging av vipper", note: "Bare farge" },
  removal: { name: "Fjerning av extensions", note: "Skånsom fjerning" },
};

export const nb = {
  common: {
    book: "Se ledige timer",
    from: (amount: string) => `fra ${amount}`,
    instagram: "Se mer på Instagram",
    tapToBook: "Trykk på en behandling for å bestille.",
    faqHeading: "Vanlige spørsmål",
  },

  nav: {
    home: "Hjem",
    extensions: "Vippeextensions",
    lift: "Vippeløft",
    prices: "Priser",
    gallery: "Galleri",
    contact: "Kontakt",
    mainMenu: "Hovedmeny",
    menu: "Meny",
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
      title: "Lashes by Linh | Vippeextensions og vippeløft på Bryn, Oslo",
      description: `Vippeextensions fra ${lowestNewSetPrice} og vippeløft fra ${lowestLiftPrice} hos Linh på Fyrstikkbakken 14C, Bryn i Oslo. Se priser og bestill time.`,
    },
    tjenester: {
      title: "Vippebehandlinger på Bryn i Oslo | Lashes by Linh",
      description:
        "Vippeextensions, vippeløft og farging av vipper på Bryn i Oslo. Se hva som passer deg.",
    },
    vippeextensions: {
      title: `Vippeextensions i Oslo fra ${lowestNewSetPrice} | Lashes by Linh`,
      description: `Klassisk, volum, mix/wispy eller mega volum. Nytt sett fra ${lowestNewSetPrice} på Bryn i Oslo. Se forskjellen og bestill time.`,
    },
    vippeloft: {
      title: `Vippeløft i Oslo fra ${lowestLiftPrice} | Lashes by Linh`,
      description: `Vippeløft med eller uten farging på Bryn i Oslo, fra ${lowestLiftPrice}. Holder omtrent 4–8 uker. Bestill time.`,
    },
    priser: {
      title: "Priser på vippeextensions og vippeløft i Oslo | Lashes by Linh",
      description: `Priser på nytt sett, påfyll, vippeløft og farging hos Lashes by Linh i Oslo. Nytt sett fra ${lowestNewSetPrice}.`,
    },
    kontakt: {
      title: "Kontakt og veibeskrivelse på Bryn, Oslo | Lashes by Linh",
      description:
        "Fyrstikkbakken 14C, 0667 Oslo. Reisevei med T-bane, buss og tog, og telefon eller SMS til Lashes by Linh.",
    },
    galleri: {
      title: "Bilder av vippeextensions og vippeløft | Lashes by Linh",
      description:
        "Bilder og korte videoer av vippeextensions og vippeløft utført av Linh på Bryn i Oslo.",
    },
    notFound: {
      title: "Siden finnes ikke | Lashes by Linh",
      description: "Siden du lette etter finnes ikke.",
    },
  },

  home: {
    heading: "Vipper formet etter øyet ditt",
    intro: "Vippeextensions, vippeløft og farging hos Linh på Bryn i Oslo.",
    newSetFrom: `Nytt sett fra ${lowestNewSetPrice}.`,
    whatToDo: "Hva vil du gjøre?",
    allMedia: "Se alle bilder og videoer",
  },

  services: {
    heading: "Behandlinger",
    allPrices: "Se alle priser",
    extensions: {
      title: "Vippeextensions",
      summary: "Fire stiler, fra naturlig til fyldig",
      description:
        "Fyldige vipper tilpasset øyet ditt, fra naturlig volumøkning til dramatisk effekt.",
    },
    lift: {
      title: "Vippeløft",
      summary: "Løfter dine egne vipper i 4–8 uker",
      description:
        "Løfter og krummer dine naturlige vipper for en åpen, frisk effekt uten extensions.",
    },
    tint: {
      title: "Farging av vipper",
      summary: "Definert blikk uten maskara",
      description: "Gir vippene dybde og farge, slik at du slipper maskara til hverdags.",
    },
  },

  prices: {
    heading: "Priser",
    giftCard: "Gavekort",
    goodToKnow: "Godt å vite",
    cancellation:
      "Avbestilling må skje i god tid før timen. Ved for sen avbestilling kan gebyr forekomme.",
    viaTimma: "Du bestiller og betaler gjennom Timma.",
    deposit: "Betal depositum",
    refillPolicy,
    categories: {
      nytt: { title: "Nytt sett", intro: "Første gang, eller etter at gamle vipper er fjernet." },
      pafyll: { title: "Påfyll", intro: "Kom tilbake innen 2–3 uker for å holde settet fyldig." },
      loft: {
        title: "Løft og farge",
        intro: "For dine egne vipper. Løftet holder omtrent 4–8 uker.",
      },
    },
    items: priceItems,
    /** For eksempel «1 t 15 min». */
    duration: (minutes: number) =>
      [
        minutes >= 60 ? `${Math.floor(minutes / 60)} t` : "",
        minutes % 60 ? `${minutes % 60} min` : "",
      ]
        .filter(Boolean)
        .join(" "),
    details: (note: string, duration: string) => `${note}, ca. ${duration}`,
  },

  styles: {
    newSet: "Nytt sett",
    refill: "Påfyll",
    book: (name: string) => `Bestill ${name.toLowerCase()}`,
    drawing: (name: string) => `Tegning av ${name}: extensions i rosa, egne vipper i hvitt`,
    klassisk: {
      name: "Klassisk",
      description:
        "Én extension på hver av dine egne vipper. Gir lengde og definisjon uten å se pyntet ut.",
    },
    volum: {
      name: "Volum",
      description: "En tynn vifte på 2–8 extensions per vippe. Fyldigere, men fortsatt mykt.",
    },
    mix: {
      name: "Mix / wispy",
      description:
        "Vi veksler mellom enkle vipper og vifter. Gir et luftig uttrykk med tydelige spisser.",
    },
    mega: {
      name: "Mega volum",
      description: "Opptil 20 ultratynne extensions per vippe. Det fyldigste uttrykket.",
    },
  },

  extensionsPage: {
    heading: "Vippeextensions i Oslo",
    intro:
      "Hvor fyldig vil du ha det? Trykk på en stil for å se forskjellen. Usikker? Vi finner den riktige sammen når du kommer.",
    beforeHeading: "Før timen",
    before:
      "Kom uten maskara og øyesminke, og dropp øyekrem og oljer dagen før. Et nytt sett tar fra 1 time og 15 minutter til 2 timer, og du ligger med øynene lukket hele veien.",
    steps: [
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
    ],
    faqs: [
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
    ],
  },

  /** Fakta om varighet og tid er hentet fra tjenestene hos Timma. */
  liftPage: {
    heading: "Vippeløft i Oslo",
    intro:
      "Vippeløft bøyer dine egne vipper oppover, uten extensions. Du får et mer åpent blikk i omtrent 4–8 uker. Linh tar imot på Bryn.",
    seeExtensions: "Vil du heller ha mer lengde og fylde? Se vippeextensions",
    faqs: [
      { q: "Hvor lenge holder et vippeløft?", a: "Omtrent 4–8 uker." },
      { q: "Hvor lang tid tar behandlingen?", a: "Sett av omtrent 1 time." },
      {
        q: "Kan jeg få farget vippene samtidig?",
        a: `Ja. Vippeløft med farging koster ${price.liftTint}, mot ${price.lift} uten farge.`,
      },
      {
        q: "Hva er forskjellen på vippeløft og vippeextensions?",
        a: "Vippeløft bøyer dine egne vipper oppover. Med vippeextensions festes det nye vipper på dine egne, som gir mer lengde og fylde, og de trenger påfyll hver 2.–3. uke.",
      },
    ],
  },

  /** Beløp, levering og gyldighet slik Timmas gavekortbutikk oppgir det. */
  giftCard: {
    heading: "Gavekort",
    text: "Velg beløpet selv. Gavekortet kommer som PDF på e-post og gjelder i 12 måneder.",
    buy: "Kjøp gavekort",
  },

  bar: { nytt: "Nytt sett", pafyll: "Påfyll", loft: "Vippeløft" },

  reviews: {
    heading: "Dette kan du forvente",
    score: "5,0",
    count: (count: number) => [`${count} omtaler`, "på Timma"],
    badge: "Toppvurdert på Timma 2026 av våre kunder",
    more: "Flere omtaler",
    previous: "Forrige omtaler",
    next: "Neste omtaler",
    all: "Les alle på Timma",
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
    heading: ["Resultater", "hos Linh"],
    filters: { alle: "Alle", extensions: "Vippeextensions", loft: "Vippeløft" },
    choose: "Velg bilde",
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
    brownWinged: "Brunt øye med vippeextensions som er lengst ytterst, satt av Linh",
    blueDense: "Blått øye med tette, buede vippeextensions",
    brownFull: "Brunt øye med lange, fyldige vippeextensions",
    brownAiry: "Brunt øye med lange, luftige vippeextensions",
    naturalCurl: "Brune øyne med naturlige vipper bøyd oppover",
    naturalDark: "Lysebrune øyne med mørke, bøyde vipper",
    blueLong: "Blått øye med lange vippeextensions",
    photo1132: "Blågrå øyne med lange, mørke vippeextensions",
    photo1214: "Grått øye med tette, buede vippeextensions",
    photo1215: "Blågrå øyne med buede vippeextensions",
    photo2528: "Brune øyne med vippeextensions som er lengst ytterst",
    photo4382: "Grønt øye med lange, spisse vippeextensions",
    photo4511: "Grågrønt øye med fyldige, buede vippeextensions",
    photo4513: "Grågrønne øyne med fyldige vippeextensions",
    photo8396: "Mørkebrunt øye med svært fyldige vippeextensions",
    photo8398: "Brunt øye med tette, mørke vippeextensions",
    photo8417: "Brunt øye etter vippeløft, med vippene bøyd oppover",
    photo8496: "Nøttebrunt øye med naturlige vippeextensions",
    photo8498: "Grå øyne med myke, naturlige vippeextensions",
    photo8499: "Grått øye med lange vippeextensions i naturlig stil",
    photo8500: "Grått øye med lette, brune vippeextensions",
    videoVolume: "Video: brune øyne med lange, fyldige vippeextensions",
    videoGrey: "Video: grå øyne med buede vippeextensions",
    videoDark: "Video: brune øyne med lange vippeextensions",
    videoBrown: "Video: brunt øye med fyldige vippeextensions",
    videoLift: "Video: brune øyne etter vippeløft",
  },

  contact: {
    heading: "Her finner du meg",
    addressTitle: "Adresse",
    hoursTitle: "Åpningstider",
    travelTitle: "Reisevei",
    contactTitle: "Kontakt",
    openingHours: (opens: string, closes: string) => [
      { days: "Mandag–lørdag", hours: `${opens}–${closes}` },
      { days: "Søndag", hours: "Stengt" },
    ],
    openingHoursNote: "Åpningstidene er veiledende og kan avvike.",
    openingHoursLink: "Se ledige timer på Timma",
    /** Gangtid og linjer hentet fra Entur 7. desember 2026. */
    directions: [
      { mode: "T-bane", stop: "Hellerud, linje 2 og 3", walk: "6 min" },
      { mode: "Buss", stop: "Klosterheim, 66 og 76", walk: "8 min" },
      { mode: "Tog", stop: "Bryn stasjon, L1", walk: "11 min" },
    ],
    walkNote: "Tidene er omtrentlig gangtid til salongen.",
    route: "Veibeskrivelse",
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
    sent: "Takk! Meldingen er sendt.",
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
    label: "Samtykke til informasjonskapsler",
    title: "Samtykke til informasjonskapsler",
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
