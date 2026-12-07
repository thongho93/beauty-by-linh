// Tittel, beskrivelse og strukturerte data for hver side. Brukes både når sidene
// forhåndsrendres ved bygg og når man navigerer i nettleseren.
import {
  business,
  highestPrice,
  lowestLiftPrice,
  lowestNewSetPrice,
  lowestPrice,
  priceCategories,
} from "./siteContent";

// Bytt til https://lashesbylinh.no når domenet er koblet til, og oppdater vercel.json likt.
export const siteUrl = "https://lashesbylinh.netlify.app";

const shareImage = "/img/og.jpg";

export type PageMeta = { path: string; title: string; description: string };

export const pages = {
  home: {
    path: "/",
    title: "Lashes by Linh | Vippeextensions og vippeløft på Bryn, Oslo",
    description: `Vippeextensions fra ${lowestNewSetPrice} og vippeløft fra ${lowestLiftPrice} hos Linh på Fyrstikkbakken 14C, Bryn i Oslo. Se priser og bestill time.`,
  },
  tjenester: {
    path: "/tjenester",
    title: "Vippebehandlinger på Bryn i Oslo | Lashes by Linh",
    description:
      "Vippeextensions, vippeløft og farging av vipper på Bryn i Oslo. Se hva som passer deg.",
  },
  vippeextensions: {
    path: "/vippeextensions",
    title: `Vippeextensions i Oslo fra ${lowestNewSetPrice} | Lashes by Linh`,
    description: `Klassisk, volum, mix/wispy eller mega volum. Nytt sett fra ${lowestNewSetPrice} på Bryn i Oslo. Se forskjellen og bestill time.`,
  },
  vippeloft: {
    path: "/vippeloft",
    title: `Vippeløft i Oslo fra ${lowestLiftPrice} | Lashes by Linh`,
    description: `Vippeløft med eller uten farging på Bryn i Oslo, fra ${lowestLiftPrice}. Holder omtrent 4–8 uker. Bestill time.`,
  },
  priser: {
    path: "/priser",
    title: "Priser på vippeextensions og vippeløft i Oslo | Lashes by Linh",
    description: `Priser på nytt sett, påfyll, vippeløft og farging hos Lashes by Linh i Oslo. Nytt sett fra ${lowestNewSetPrice}.`,
  },
  kontakt: {
    path: "/kontakt",
    title: "Kontakt og veibeskrivelse på Bryn, Oslo | Lashes by Linh",
    description:
      "Fyrstikkbakken 14C, 0667 Oslo. Reisevei med T-bane, buss og tog, og telefon eller SMS til Lashes by Linh.",
  },
  galleri: {
    path: "/galleri",
    title: "Bilder av vippeextensions og vippeløft | Lashes by Linh",
    description:
      "Bilder og korte videoer av vippeextensions og vippeløft utført av Linh på Bryn i Oslo.",
  },
} satisfies Record<string, PageMeta>;

/** Skrives til 404.html og skal ikke indekseres. */
export const notFoundPage: PageMeta = {
  path: "404",
  title: "Siden finnes ikke | Lashes by Linh",
  description: "Siden du lette etter finnes ikke.",
};

export const canonicalUrl = (page: PageMeta) => `${siteUrl}${page.path}`;

const toNumber = (price: string) => Number(price.replace(/\D/g, ""));

// Ingen stjerner her: Google godtar ikke at en bedrift merker opp omtaler om seg selv.
function structuredData() {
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
    sameAs: [business.instagramUrl, business.timmaUrl],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Behandlinger",
      itemListElement: priceCategories.flatMap((category) =>
        category.items
          // Tillegg som «+20 kr» er ikke en egen behandling.
          .filter((item) => !item.price.startsWith("+"))
          .map((item) => ({
            "@type": "Offer",
            price: toNumber(item.price),
            priceCurrency: "NOK",
            itemOffered: { "@type": "Service", name: `${item.name} (${category.title})` },
          })),
      ),
    },
  };
}

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

/** HTML til <head> for én side. Brukes av forhåndsrendringen. */
export function renderHead(page: PageMeta) {
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const tags = [`<title>${title}</title>`, `<meta name="description" content="${description}" />`];

  if (page === notFoundPage) {
    tags.push('<meta name="robots" content="noindex" />');
    return tags.join("\n    ");
  }

  const url = canonicalUrl(page);
  tags.push(
    `<link rel="canonical" href="${url}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="nb_NO" />',
    `<meta property="og:site_name" content="${escapeHtml(business.name)}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${siteUrl}${shareImage}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
  );

  if (page.path === "/") {
    const json = JSON.stringify(structuredData()).replace(/</g, "\\u003c");
    tags.push(`<script type="application/ld+json">${json}</script>`);
  }

  return tags.join("\n    ");
}
