// All English text. Typen sørger for at ingenting fra nb.ts mangler.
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
import type { Dictionary } from "./nb";

const texts = pageTexts("en");

/** For example «1 h 15 min». */
const formatDuration = (minutes: number) =>
  [minutes >= 60 ? `${Math.floor(minutes / 60)} h` : "", minutes % 60 ? `${minutes % 60} min` : ""]
    .filter(Boolean)
    .join(" ");

const removalFaq = isVisible("removal")
  ? [
      {
        q: "What if I want my extensions removed?",
        a: `Let us remove them, so you don't pull out your own lashes. Removal costs ${price.removal} and takes about ${formatDuration(minutesOf("removal"))}.`,
      },
    ]
  : [];

export const en: Dictionary = {
  common: {
    book: "See available times",
    from: (amount) => `from ${amount}`,
    instagram: "See more on Instagram",
    tapToBook: "Tap a treatment to book it.",
    faqHeading: "Common questions",
  },

  banner: {
    label: "Message from the salon",
    close: "Close the message",
  },

  nav: {
    skip: "Skip to content",
    snow: "Snowfall",
    snowOff: "Turn off the snow",
    snowOn: "Turn on the snow",
    home: "Home",
    extensions: "Lash extensions",
    lift: "Lash lift",
    prices: "Prices",
    gallery: "Gallery",
    contact: "Contact",
    mainMenu: "Main menu",
    menu: "Menu",
    toTop: "Back to top",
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
      title: "Lashes by Linh | Eyelash extensions and lash lift in Bryn, Oslo",
      description: `Eyelash extensions from ${lowestNewSetPrice} and lash lift from ${lowestLiftPrice} with Linh at ${business.street}, Bryn in Oslo. See prices and book a time.`,
    },
    tjenester: {
      title: "Lash treatments in Bryn, Oslo | Lashes by Linh",
      description:
        "Lash extensions, lash lift and lash tint with Linh in Bryn, Oslo. See what suits you best, what it costs and how long it lasts.",
    },
    vippeextensions: {
      title: `Eyelash extensions in Oslo from ${lowestNewSetPrice} | Lashes by Linh`,
      description: `Classic, Classic Plus, volume, mix/wispy or mega volume. New set from ${lowestNewSetPrice} in Bryn, Oslo, with infill and removal. See the difference and book a time.`,
    },
    vippeloft: {
      title: `Lash lift in Oslo from ${lowestLiftPrice} | Lashes by Linh`,
      description: `Lash lift with or without tint in Bryn, Oslo, from ${lowestLiftPrice}. An open look with your own lashes for about 4–8 weeks. Book a time.`,
    },
    priser: {
      title: "Lash extension and lash lift prices in Oslo | Lashes by Linh",
      description: `Prices for new sets, infills, lash lift and tint at Lashes by Linh in Oslo. New set from ${lowestNewSetPrice}. See times, cancellation and gift cards.`,
    },
    kontakt: {
      title: "Contact and directions, Bryn in Oslo | Lashes by Linh",
      description: `${business.street}, ${business.city}. How to get there by metro, bus and train, and how to call or text Lashes by Linh.`,
    },
    galleri: {
      title: "Eyelash extension and lash lift photos | Lashes by Linh",
      description:
        "Photos and short videos of lash extensions and lash lifts by Linh in Bryn, Oslo. See styles from natural to full and find your favourite.",
    },
    notFound: {
      title: "Page not found | Lashes by Linh",
      description: "The page you were looking for does not exist.",
    },
  },

  home: {
    ...texts.home,
    newSetFrom: `New set from ${lowestNewSetPrice}.`,
    whatToDo: "What would you like?",
    allMedia: "See more photos and videos",
    seeMore: "Read more",
    scrollDown: "See more",
    chooseStyle: "Choose a style",
  },

  homeFaq: {
    faqs: withHomeFaqs(
      texts.homeFaqs,
      isVisible("lift") && isVisible("classicNew")
        ? [
            {
              q: "How long does it take?",
              a: `A lash lift takes about ${formatDuration(minutesOf("lift"))}. A new set of lash extensions takes from ${formatDuration(shortestNewSetMinutes)} to ${formatDuration(longestNewSetMinutes)}, and a refill is shorter. See all times under Prices.`,
            },
          ]
        : [],
      removalFaq,
    ),
  },

  services: {
    ...texts.services,
    allPrices: "See all prices",
  },

  prices: {
    heading: texts.prices.heading,
    giftCard: "Gift card",
    goodToKnow: "Good to know",
    cancellation: cancellation.en,
    viaTimma: "You book and pay through Timma.",
    deposit: "Pay deposit",
    refillPolicy: texts.prices.refillPolicy,
    faqs: texts.prices.faqs,
    categories: texts.prices.categories,
    items: priceTexts("en"),
    duration: formatDuration,
    details: (note, duration) => `${note}, about ${duration}`,
  },

  styles: {
    newSet: "New set",
    refill: "Infill",
    suitsLabel: "Suits",
    lookLabel: "Look",
    timeLabel: "Time",
    time: (duration) => `about ${duration}`,
    book: (name) => `Book ${name.toLowerCase()}`,
    heading: (name) => `${name} lash extensions`,
    drawing: (name) => `Drawing of ${name}: extensions in pink, your own lashes in white`,
    ...texts.styles,
  },

  extensionsPage: {
    ...texts.extensionsPage,
    faqs: [...texts.extensionsPage.faqs, ...removalFaq, ...texts.extensionsPage.closingFaqs],
    stylesHeading: "Choose a style for your eyelashes",
    refillHeading: "Lash extension infill",
    refill: `Your lashes grow and shed naturally, so the set needs infills. We recommend an infill within 3 weeks (mega volume within 2–3 weeks). Infills cost from ${barOffers.pafyll.price}, and only apply to lashes done here.`,
    removalHeading: "Lash extension removal",
    removal: isVisible("removal")
      ? `Want your extensions off? Let us remove them gently, so you don't pull out your own eyelashes. Removal costs ${price.removal} and takes about ${formatDuration(minutesOf("removal"))}.`
      : "",
    localHeading: "Lash extensions in Bryn, easy to reach from all of Oslo",
    local: `The salon is at ${business.street} in Bryn. It is a short walk from Hellerud and Høyenhall metro stations, with buses and trains (Bryn station) nearby. Street parking nearby is free, and a garage on site can be arranged with Linh. See directions and opening hours below.`,
  },

  liftPage: {
    heading: texts.liftPage.heading,
    intro: texts.liftPage.intro,
    seeExtensions: "Would you rather have more length and volume? See lash extensions",
    faqs: texts.liftPage.faqs,
  },

  giftCard: {
    heading: texts.giftCard.heading,
    text: texts.giftCard.text,
    buy: "Buy gift card",
  },

  bar: { nytt: "New set", pafyll: "Infill", loft: "Lash lift" },

  reviews: {
    heading: texts.reviewsHeading,
    intro: texts.reviewsIntro,
    badge: "Top rated on Timma 2026 by our customers",
    badge2025: "Top rated on Timma 2025 by our customers",
    more: "More reviews",
    previous: "Previous reviews",
    next: "Next reviews",
    all: (count: number) => `Read all ${count} on Timma`,
    allGoogle: (count: number) => `Read all ${count} on Google`,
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
    heading: texts.galleryHeading,
    filters: { alle: "All", extensions: "Lash extensions", loft: "Lash lift" },
    choose: "Choose a photo",
    describe: (eyes, loft) => `${eyes} with ${loft ? "a lash lift" : "lash extensions"}`,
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
    blueDense: "Blue eye with dense, curled lash extensions",
    brownFull: "Brown eye with long, full eyelashes",
    naturalCurl: "Brown eyes with natural lashes curled upwards",
    photo1215: "Blue-grey eyes with curled lash extensions",
  },

  contact: {
    heading: texts.contactHeading,
    hoursTitle: "Opening hours",
    contactTitle: "Contact",
    days: { mon: "Monday", fri: "Friday", sat: "Saturday", sun: "Sunday" },
    dayRange: (from, to) => (from === to ? from : `${from}–${to}`),
    closed: "Closed",
    openingHoursNote: "Opening hours are a guide only and may vary.",
    directions: [
      { mode: "Metro", stop: "Hellerud, lines 2 and 3", walk: "6 min" },
      { mode: "Metro", stop: "Høyenhall, lines 1 and 4", walk: "6 min" },
      { mode: "Bus", stop: "Klosterheim, 66 and 76", walk: "8 min" },
      { mode: "Train", stop: "Bryn station, L1", walk: "11 min" },
    ],
    walkNote: "Approximate walking time to the salon",
    parking: [
      { mode: "Parking", stop: "Street parking nearby", walk: "Free" },
      { mode: "Parking", stop: "Garage on site, arranged with Linh", walk: "30 kr/visit" },
    ],
    more: "Opening hours and contact",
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
    responseNote: "We usually reply within a day. If it is urgent, call or text.",
    sent: "Thank you! Your message has been sent. We usually reply within a day.",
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
    settings: "Change your cookie choice",
    close: "Close without changing",
    current: {
      granted: "You have currently accepted.",
      denied: "You have currently declined.",
    },
    label: "Cookie consent",
    title: "Cookie consent",
    short:
      "We would like to use Google cookies for statistics (Analytics) and a map (Maps), only if you consent.",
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
