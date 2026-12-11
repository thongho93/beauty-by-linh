// Adresser, søketreff og strukturerte data for hver side på hvert språk. Brukes både når
// sidene forhåndsrendres ved bygg og når man navigerer i nettleseren. Selve tekstene
// ligger i src/i18n.
import { dictionaries } from "@/i18n";
import { defaultLang, langs, languages, type Lang } from "@/i18n/languages";
import { pageKeys, routes, type PageKey } from "@/i18n/routes";
import { openingSpecs } from "./openingHours";
import { business, highestPrice, lowestPrice, price, priceCategories } from "./siteContent";

// Hovedadressen i Netlify. Endres den, oppdater også vercel.json og public/_redirects.
// Google Analytics teller bare besøk på dette vertsnavnet.
export const siteUrl = "https://www.lashesbylinh.no";

const shareImage = "/img/og.jpg";

export type PageMeta = {
  lang: Lang;
  /** null er siden som vises når adressen ikke finnes. */
  page: PageKey | null;
  path: string;
  title: string;
  description: string;
};

export function pageMeta(page: PageKey | null, lang: Lang): PageMeta {
  const text = dictionaries[lang].meta[page ?? "notFound"];
  const path = page ? routes[page][lang] : `${languages[lang].prefix}/404`;
  return { lang, page, path, ...text };
}

/** Alle sidene som skrives ved bygg, med én 404-side per språk. */
export const allPages = () =>
  langs.flatMap((lang) => [...pageKeys, null].map((page) => pageMeta(page, lang)));

export const canonicalUrl = (page: PageMeta) => `${siteUrl}${page.path}`;

/** Samme side på alle språk, for hreflang. x-default er hovedspråket. */
export const alternates = (page: PageKey) =>
  [...langs.map((lang) => [lang, lang] as const), ["x-default", defaultLang] as const].map(
    ([hreflang, lang]) => ({ hreflang, href: `${siteUrl}${routes[page][lang]}` }),
  );

const toNumber = (amount: string) => Number(amount.replace(/\D/g, ""));

// Ingen stjerner her: Google godtar ikke at en bedrift merker opp omtaler om seg selv.
function structuredData(lang: Lang) {
  const t = dictionaries[lang];
  const hours = openingSpecs.map(({ days, opens, closes }) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: days,
    opens,
    closes,
  }));

  return {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    "@id": `${siteUrl}/#salong`,
    name: business.name,
    url: `${siteUrl}/`,
    image: `${siteUrl}${shareImage}`,
    telephone: business.phoneHref,
    priceRange: `${toNumber(lowestPrice)}–${toNumber(highestPrice)} kr`,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.street,
      postalCode: business.postalCode,
      addressLocality: business.locality,
      addressCountry: "NO",
    },
    geo: { "@type": "GeoCoordinates", ...business.geo },
    openingHoursSpecification: hours.length === 1 ? hours[0] : hours,
    sameAs: [business.instagramUrl, business.timmaUrl],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: t.offerCatalog,
      itemListElement: priceCategories.flatMap((category) =>
        category.items
          // Tillegg som «+20 kr» er ikke en egen behandling.
          .filter((item) => !price[item.id].startsWith("+"))
          .map((item) => ({
            "@type": "Offer",
            price: toNumber(price[item.id]),
            priceCurrency: "NOK",
            itemOffered: {
              "@type": "Service",
              name: `${t.prices.items[item.id].name} (${t.prices.categories[category.key].title})`,
            },
          })),
      ),
    },
  };
}

/** Spørsmålene som står på siden, som FAQPage. Teksten må være den samme som kundene ser. */
function faqStructuredData(page: PageKey, lang: Lang) {
  const t = dictionaries[lang];
  const faqs = {
    home: t.homeFaq.faqs,
    vippeextensions: t.extensionsPage.faqs,
    vippeloft: t.liftPage.faqs,
  }[page as "home" | "vippeextensions" | "vippeloft"];
  if (!faqs?.length) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

/** Brødsmulen i søketreff: forsiden og så siden man er på. Forsiden har ingen. */
function breadcrumbStructuredData(page: PageKey, lang: Lang) {
  if (page === "home") return null;
  const t = dictionaries[lang];
  const names: Record<Exclude<PageKey, "home">, string> = {
    tjenester: t.services.heading,
    vippeextensions: t.nav.extensions,
    vippeloft: t.nav.lift,
    priser: t.nav.prices,
    galleri: t.nav.gallery,
    kontakt: t.nav.contact,
  };

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: business.name,
        item: `${siteUrl}${routes.home[lang]}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: names[page],
        item: `${siteUrl}${routes[page][lang]}`,
      },
    ],
  };
}

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

/** HTML til <head> for én side. Brukes av forhåndsrendringen. */
export function renderHead(page: PageMeta) {
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const tags = [`<title>${title}</title>`, `<meta name="description" content="${description}" />`];

  if (!page.page) {
    tags.push('<meta name="robots" content="noindex" />');
    return tags.join("\n    ");
  }

  const url = canonicalUrl(page);
  tags.push(
    `<link rel="canonical" href="${url}" />`,
    ...alternates(page.page).map(
      ({ hreflang, href }) => `<link rel="alternate" hreflang="${hreflang}" href="${href}" />`,
    ),
    '<meta property="og:type" content="website" />',
    `<meta property="og:locale" content="${languages[page.lang].ogLocale}" />`,
    `<meta property="og:site_name" content="${escapeHtml(business.name)}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${siteUrl}${shareImage}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
  );

  const data = [
    page.page === "home" ? structuredData(page.lang) : null,
    faqStructuredData(page.page, page.lang),
    breadcrumbStructuredData(page.page, page.lang),
  ];
  for (const item of data) {
    if (!item) continue;
    const json = JSON.stringify(item).replace(/</g, "\\u003c");
    tags.push(`<script type="application/ld+json">${json}</script>`);
  }

  return tags.join("\n    ");
}
