// All English text. Typen sørger for at ingenting fra nb.ts mangler.
import { lowestLiftPrice, lowestNewSetPrice, price } from "@/data/siteContent";
import type { Dictionary } from "./nb";

const refillPolicy =
  "Infills are only for lashes applied here. If you have lashes from another salon, we remove them and apply a new set.";

export const en: Dictionary = {
  common: {
    book: "See available times",
    from: (amount) => `from ${amount}`,
    instagram: "See more on Instagram",
    tapToBook: "Tap a treatment to book it.",
    faqHeading: "Common questions",
  },

  nav: {
    home: "Home",
    extensions: "Lash extensions",
    lift: "Lash lift",
    prices: "Prices",
    gallery: "Gallery",
    contact: "Contact",
    mainMenu: "Main menu",
    menu: "Menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    logo: "Lashes by Linh, to the front page",
    language: "Language",
  },

  install: {
    title: "Add to your home screen",
    summary: "Booking is then one tap away",
    openInBrowser: "Tap ⋯ and open the page in your browser",
    ios: [
      "Tap the Share button in your browser (it may be behind ⋯)",
      "Choose “Add to Home Screen”",
      "Tap “Add”",
    ],
    android: [
      "Tap ⋮ at the top of your browser",
      "Choose “Add to Home screen” or “Install app”",
      "Confirm",
    ],
    button: "Add now",
  },

  meta: {
    home: {
      title: "Lashes by Linh | Lash extensions and lash lift in Bryn, Oslo",
      description: `Lash extensions from ${lowestNewSetPrice} and lash lift from ${lowestLiftPrice} with Linh at Fyrstikkbakken 14C, Bryn in Oslo. See prices and book a time.`,
    },
    tjenester: {
      title: "Lash treatments in Bryn, Oslo | Lashes by Linh",
      description:
        "Lash extensions, lash lift and lash tint in Bryn, Oslo. See what suits you best.",
    },
    vippeextensions: {
      title: `Lash extensions in Oslo from ${lowestNewSetPrice} | Lashes by Linh`,
      description: `Classic, volume, mix/wispy or mega volume. New set from ${lowestNewSetPrice} in Bryn, Oslo. See the difference and book a time.`,
    },
    vippeloft: {
      title: `Lash lift in Oslo from ${lowestLiftPrice} | Lashes by Linh`,
      description: `Lash lift with or without tint in Bryn, Oslo, from ${lowestLiftPrice}. Lasts about 4–8 weeks. Book a time.`,
    },
    priser: {
      title: "Lash extension and lash lift prices in Oslo | Lashes by Linh",
      description: `Prices for new sets, infills, lash lift and tint at Lashes by Linh in Oslo. New set from ${lowestNewSetPrice}.`,
    },
    kontakt: {
      title: "Contact and directions, Bryn in Oslo | Lashes by Linh",
      description:
        "Fyrstikkbakken 14C, 0667 Oslo. How to get there by metro, bus and train, and how to call or text Lashes by Linh.",
    },
    galleri: {
      title: "Lash extension and lash lift photos | Lashes by Linh",
      description:
        "Photos and short videos of lash extensions and lash lifts by Linh in Bryn, Oslo.",
    },
    notFound: {
      title: "Page not found | Lashes by Linh",
      description: "The page you were looking for does not exist.",
    },
  },

  home: {
    heading: "Lashes shaped to your eyes",
    intro: "Lash extensions, lash lift and tint with Linh in Bryn, Oslo.",
    newSetFrom: `New set from ${lowestNewSetPrice}.`,
    whatToDo: "What would you like?",
    allMedia: "See all photos and videos",
  },

  services: {
    heading: "Treatments",
    allPrices: "See all prices",
    extensions: {
      title: "Lash extensions",
      summary: "Four styles, from natural to full",
      description: "Fuller lashes shaped to your eyes, from a natural boost to a dramatic look.",
    },
    lift: {
      title: "Lash lift",
      summary: "Lifts your own lashes for 4–8 weeks",
      description:
        "Lifts and curls your natural lashes for an open, fresh look without extensions.",
    },
    tint: {
      title: "Lash tint",
      summary: "Defined eyes without mascara",
      description: "Gives your lashes depth and colour, so you can skip mascara day to day.",
    },
  },

  prices: {
    heading: "Prices",
    giftCard: "Gift card",
    goodToKnow: "Good to know",
    cancellation:
      "Please cancel well before your appointment. A fee may apply to late cancellations.",
    viaTimma: "You book and pay through Timma.",
    deposit: "Pay deposit",
    refillPolicy,
    categories: {
      nytt: { title: "New set", intro: "Your first time, or after old lashes have been removed." },
      pafyll: { title: "Infill", intro: "Come back within 2–3 weeks to keep the set full." },
      loft: {
        title: "Lift and tint",
        intro: "For your own lashes. The lift lasts about 4–8 weeks.",
      },
    },
    items: {
      classicNew: { name: "Classic", note: "Natural" },
      classicPlusNew: { name: "Classic Plus", note: "A little fuller" },
      volumeNew: { name: "Volume 2D–8D", note: "Full and soft" },
      mixNew: { name: "Mix / wispy", note: "Airy with spikes" },
      megaNew: { name: "Mega volume", note: "Fullest" },
      brownAddOn: { name: "Brown lashes", note: "Add-on to a new set" },
      classicRefill: { name: "Classic", note: "Within 3 weeks" },
      classicPlusRefill: { name: "Classic Plus", note: "Within 3 weeks" },
      volumeRefill: { name: "Volume", note: "Within 3 weeks" },
      mixRefill: { name: "Mix / wispy", note: "Within 3 weeks" },
      megaRefill: { name: "Mega volume", note: "2–3 weeks" },
      quickClassic: { name: "Quick infill, classic", note: "Within 2 weeks" },
      quickVolume: { name: "Quick infill, volume or mix", note: "Within 2 weeks" },
      lift: { name: "Lash lift", note: "Curl without colour" },
      liftTint: { name: "Lash lift with tint", note: "Curl and colour" },
      tint: { name: "Lash tint", note: "Colour only" },
      removal: { name: "Extension removal", note: "Gentle removal" },
    },
    duration: (minutes) =>
      [
        minutes >= 60 ? `${Math.floor(minutes / 60)} h` : "",
        minutes % 60 ? `${minutes % 60} min` : "",
      ]
        .filter(Boolean)
        .join(" "),
    details: (note, duration) => `${note}, about ${duration}`,
  },

  styles: {
    newSet: "New set",
    refill: "Infill",
    book: (name) => `Book ${name.toLowerCase()}`,
    drawing: (name) => `Drawing of ${name}: extensions in pink, your own lashes in white`,
    klassisk: {
      name: "Classic",
      description:
        "One extension on each of your own lashes. Adds length and definition without looking done up.",
    },
    volum: {
      name: "Volume",
      description: "A fine fan of 2–8 extensions per lash. Fuller, but still soft.",
    },
    mix: {
      name: "Mix / wispy",
      description:
        "We alternate single lashes and fans. Gives an airy look with clear, defined spikes.",
    },
    mega: {
      name: "Mega volume",
      description: "Up to 20 ultra-fine extensions per lash. The fullest look.",
    },
  },

  extensionsPage: {
    heading: "Lash extensions in Oslo",
    intro:
      "How full would you like them? Tap a style to see the difference. Not sure? We will find the right one together when you arrive.",
    beforeHeading: "Before your visit",
    before:
      "Come without mascara and eye make-up, and skip eye cream and oils the day before. A new set takes from 1 hour 15 minutes to 2 hours, and you lie with your eyes closed the whole time.",
    steps: [
      {
        title: "Consultation",
        text: "We go through what you want and how your lashes are doing, and suggest a style and length.",
      },
      {
        title: "Preparation",
        text: "Your eyes are cleansed, and the lower lashes are gently taped out of the way.",
      },
      {
        title: "Application",
        text: "Extensions are attached one by one to your own lashes with medically approved glue.",
      },
      {
        title: "Drying and finish",
        text: "The glue sets, you see the result and get tips for care at home.",
      },
    ],
    faqs: [
      {
        q: "How long do lash extensions last?",
        a: "Usually 3–5 weeks, depending on your lash growth cycle and care. We recommend an infill every 2–3 weeks.",
      },
      {
        q: "Do extensions damage my own lashes?",
        a: "No. Applied with the right products and technique, lash extensions are safe for your own lashes.",
      },
      {
        q: "Can I wear mascara on extensions?",
        a: "We do not recommend it, because mascara can break down the glue. The set already looks full.",
      },
      { q: "Do you do infills on sets from other salons?", a: refillPolicy },
    ],
  },

  liftPage: {
    heading: "Lash lift in Oslo",
    intro:
      "A lash lift curls your own lashes upwards, without extensions. Your eyes look more open for about 4–8 weeks. Linh welcomes you in Bryn.",
    seeExtensions: "Would you rather have more length and volume? See lash extensions",
    faqs: [
      { q: "How long does a lash lift last?", a: "About 4–8 weeks." },
      { q: "How long does the treatment take?", a: "Set aside about 1 hour." },
      {
        q: "Can I have my lashes tinted at the same time?",
        a: `Yes. A lash lift with tint costs ${price.liftTint}, compared with ${price.lift} without.`,
      },
      {
        q: "What is the difference between a lash lift and lash extensions?",
        a: "A lash lift curls your own lashes upwards. With lash extensions, new lashes are attached to your own, which adds length and volume, and they need an infill every 2–3 weeks.",
      },
    ],
  },

  giftCard: {
    heading: "Gift card",
    text: "Choose the amount yourself. The gift card arrives as a PDF by email and is valid for 12 months.",
    buy: "Buy gift card",
  },

  bar: { nytt: "New set", pafyll: "Infill", loft: "Lash lift" },

  reviews: {
    heading: "What you can expect",
    score: "5.0",
    count: (count) => [`${count} reviews`, "on Timma"],
    badge: "Top rated on Timma 2026 by our customers",
    more: "More reviews",
    previous: "Previous reviews",
    next: "Next reviews",
    all: "Read them all on Timma",
    quote: (text) => `“${text}”`,
    translated: "Customer reviews, translated from Norwegian.",
    expectations: {
      gentle: {
        title: "A gentle treatment",
        service: "volume, new set",
        text: "Lin was so careful and moved so calmly that I did not feel any pulling on my lashes at all.",
      },
      explained: {
        title: "Everything explained first",
        service: "mega volume, new set",
        text: "She is very thorough and explains everything carefully beforehand, which makes you feel safe.",
      },
      lasting: {
        title: "Lashes that last",
        service: "volume or mix infill",
        text: "… she is super flexible with appointments, does a really meticulous job and the lashes last a long time!",
      },
    },
    list: {
      veronica: {
        service: "volume infill",
        text: "I have tried many in Oslo without being happy. Luckily I found Linh, who was incredibly good.",
      },
      katie: {
        service: "classic, new set",
        text: "I have been a regular here for almost a year and I am just as happy every time. Always helpful and nice to chat with.. and of course lovely lashes when you walk out the door.. See you!",
      },
      anniken: {
        service: "lash lift and tint",
        text: "Always 10/10. I do not want to go anywhere else.",
      },
      tanja: {
        service: "volume infill",
        text: "My regular lash technician for a year now. Incredibly thorough and quick, with quality lashes that last and still look lovely when it is nearly time for an infill! Always great at delivering exactly what I want.",
      },
      tien: {
        service: "classic, new set",
        text: "My favourite place to go for lashes. Lin is really skilled, always manages to sort out my lashes even though they are very weak, and gives me good advice!",
      },
      hanne: {
        service: "wispy/mix infill",
        text: "Linh is a very pleasant and skilled lash designer, and I am always happy after a visit with her.",
      },
    },
  },

  gallery: {
    heading: ["Results", "by Linh"],
    filters: { alle: "All", extensions: "Lash extensions", loft: "Lash lift" },
    choose: "Choose a photo",
    video: (treatment) => `${treatment}, video`,
    play: "Play the video",
    stop: "Pause the video",
    eyes: {
      brown: "Brown eyes",
      darkBrown: "Dark brown eyes",
      lightBrown: "Light brown eyes",
      hazel: "Hazel eyes",
      blue: "Blue eyes",
      blueGrey: "Blue-grey eyes",
      grey: "Grey eyes",
      greyGreen: "Grey-green eyes",
      green: "Green eyes",
    },
  },

  alt: {
    brownWinged: "Brown eye with lash extensions longest at the outer corner, applied by Linh",
    blueDense: "Blue eye with dense, curled lash extensions",
    brownFull: "Brown eye with long, full lash extensions",
    brownAiry: "Brown eye with long, airy lash extensions",
    naturalCurl: "Brown eyes with natural lashes curled upwards",
    naturalDark: "Light brown eyes with dark, curled lashes",
    blueLong: "Blue eye with long lash extensions",
    photo1132: "Blue-grey eyes with long, dark lash extensions",
    photo1214: "Grey eye with dense, curled lash extensions",
    photo1215: "Blue-grey eyes with curled lash extensions",
    photo2528: "Brown eyes with lash extensions longest at the outer corners",
    photo4382: "Green eye with long, spiky lash extensions",
    photo4511: "Grey-green eye with full, curled lash extensions",
    photo4513: "Grey-green eyes with full lash extensions",
    photo8396: "Dark brown eye with very full lash extensions",
    photo8398: "Brown eye with dense, dark lash extensions",
    photo8417: "Brown eye after a lash lift, with the lashes curled upwards",
    photo8496: "Hazel eye with natural lash extensions",
    photo8498: "Grey eyes with soft, natural lash extensions",
    photo8499: "Grey eye with long lash extensions in a natural style",
    photo8500: "Grey eye with light, brown lash extensions",
    videoVolume: "Video: brown eyes with long, full lash extensions",
    videoGrey: "Video: grey eyes with curled lash extensions",
    videoDark: "Video: brown eyes with long lash extensions",
    videoBrown: "Video: brown eye with full lash extensions",
    videoLift: "Video: brown eyes after a lash lift",
  },

  contact: {
    heading: "Where to find me",
    addressTitle: "Address",
    hoursTitle: "Opening hours",
    travelTitle: "Getting here",
    contactTitle: "Contact",
    openingHours: (opens, closes) => [
      { days: "Monday–Saturday", hours: `${opens}–${closes}` },
      { days: "Sunday", hours: "Closed" },
    ],
    openingHoursNote: "Opening hours are a guide only and may vary.",
    openingHoursLink: "See available times on Timma",
    directions: [
      { mode: "Metro", stop: "Hellerud, lines 2 and 3", walk: "6 min" },
      { mode: "Bus", stop: "Klosterheim, 66 and 76", walk: "8 min" },
      { mode: "Train", stop: "Bryn station, L1", walk: "11 min" },
    ],
    walkNote: "Times are approximate walking time to the salon.",
    route: "Directions",
    map: {
      title: "Map showing where the salon is",
      show: "Show map",
      note: "The map comes from Google, which then receives information about your visit and may store cookies.",
    },
    sms: "Send a text",
    call: (phone) => `Call ${phone}`,
    formTitle: "Send a message",
    name: "Name",
    email: "Email",
    message: "Message",
    send: "Send message",
    sending: "Sending…",
    missing: "Fill in your name, email and message.",
    sent: "Thank you! Your message has been sent.",
    failed: (phone) =>
      `Your message was not sent from the website. We will try to open your email app. If nothing happens, send a text to ${phone}.`,
    mailSubject: (name) => `Enquiry from ${name}`,
    mailBody: (name, email, message) => `From: ${name}\nEmail: ${email}\n\n${message}`,
  },

  footer: {
    tagline: "Lash extensions and lash lift with Linh in Bryn, Oslo.",
    menu: "Footer menu",
    privacy: "Privacy",
    privacyText:
      "Messages from the form are sent through Netlify, which hosts the website. Your details are only used to reply to you.",
    privacyAnalytics:
      "If you consent, we use Google Analytics to analyse how many people visit the website, how they find it and what they click on, and we show a map from Google Maps. Google then stores cookies on your device (Analytics for up to two years), and may process the data outside the EU/EEA. Without consent, the map is only loaded if you tap “Show map”. You can change or withdraw your consent at any time.",
    privacyRights: (email) =>
      `Lashes by Linh is responsible for your data. Ask to see or delete it at ${email}. You can also complain to the Norwegian Data Protection Authority.`,
    changeConsent: "Change consent",
    allServices: "All treatments",
  },

  consent: {
    label: "Cookie consent",
    title: "Cookie consent",
    text: "We would like to use cookies from Google to analyse website traffic (Google Analytics) and to show a map to the salon (Google Maps). They are only stored if you give your consent.",
    more: "Read more about privacy",
    accept: "Accept",
    reject: "Decline",
  },

  notFound: {
    heading: "Page not found",
    text: "The address may be mistyped, or the page has moved.",
    home: "To the front page",
    prices: "See the prices",
  },

  offerCatalog: "Treatments",
};
