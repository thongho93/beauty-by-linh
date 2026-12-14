// Kontrollerer innholdet i content/ før bygg. Feltene der endres i skjemaer, så en skrivefeil
// skal stoppe publiseringen med en forklaring, ikke havne på nettsiden.
import { access, readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const project = fileURLToPath(new URL("..", import.meta.url));
const contentDir = process.argv[2] ?? join(project, "content");

const priceFiles = {
  "priser/nytt-sett.json": [
    "classicNew",
    "classicPlusNew",
    "volumeNew",
    "mixNew",
    "megaNew",
    "brownAddOn",
  ],
  "priser/pafyll.json": [
    "classicRefill",
    "classicPlusRefill",
    "volumeRefill",
    "mixRefill",
    "megaRefill",
    "quickClassic",
    "quickVolume",
  ],
  "priser/loft-og-farge.json": ["lift", "liftTint", "tint", "removal"],
};

// Uten én synlig i hver gruppe får sidene hull: stilvelgeren, «fra»-prisene og løftsiden.
const mustShowOne = [
  [
    "priser/nytt-sett.json",
    ["classicNew", "classicPlusNew", "volumeNew", "mixNew", "megaNew"],
    "Minst ett av Klassisk, Klassisk pluss, Volum, Mix / wispy og Mega volum må vises.",
  ],
  ["priser/pafyll.json", priceFiles["priser/pafyll.json"], "Minst ett påfyll må vises."],
  [
    "priser/loft-og-farge.json",
    ["lift", "liftTint"],
    "Minst ett av vippeløft med og uten farging må vises.",
  ],
];

const errors = [];
const shown = (value) => {
  if (value === undefined) return "tomt";
  const text = JSON.stringify(value);
  return text.length > 80 ? `${text.slice(0, 80)}…` : text;
};

function check(ok, where, rule, value) {
  if (!ok) errors.push(`${where}: ${rule} (nå: ${shown(value)})`);
}

const isText = (value) => typeof value === "string" && value.trim() !== "";
const isWhole = (value, min, max) => Number.isInteger(value) && value >= min && value <= max;
const isNumber = (value, min, max) => typeof value === "number" && value >= min && value <= max;
const isOptionalBoolean = (value) => value === undefined || typeof value === "boolean";
const isTime = (value) => typeof value === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(value);

async function read(file) {
  const path = join(contentDir, file);
  try {
    const data = JSON.parse(await readFile(path, "utf8"));
    if (data && typeof data === "object") return data;
    throw new Error("innholdet er ikke et objekt");
  } catch (error) {
    errors.push(`${relative(process.cwd(), path)}: kan ikke leses (${error.message})`);
    return null;
  }
}

for (const [file, ids] of Object.entries(priceFiles)) {
  const data = await read(file);
  if (!data) continue;

  for (const id of ids) {
    const item = data[id];
    if (!item) {
      errors.push(`${file}: behandlingen ${id} mangler. Skjul den i stedet for å fjerne den.`);
      continue;
    }

    const where = (field) => `${file} → ${item.navn || id} → ${field}`;
    check(isWhole(item.pris, 1, 20000), where("Pris"), "må være et helt tall i kroner", item.pris);
    check(
      isWhole(item.minutter, 5, 480),
      where("Varighet"),
      "må være et helt antall minutter, 5–480",
      item.minutter,
    );
    for (const [key, label] of [
      ["navn", "Navn på norsk"],
      ["forklaring", "Forklaring på norsk"],
      ["navnEngelsk", "Navn på engelsk"],
      ["forklaringEngelsk", "Forklaring på engelsk"],
      ["timma", "Navnet hos Timma (norsk)"],
      ["timmaEngelsk", "Navnet hos Timma (engelsk)"],
    ]) {
      check(isText(item[key]), where(label), "kan ikke være tomt", item[key]);
    }
    check(isOptionalBoolean(item.skjult), where("Skjul"), "må være av eller på", item.skjult);
  }

  for (const [groupFile, group, message] of mustShowOne) {
    if (groupFile === file && group.every((id) => data[id]?.skjult === true)) {
      errors.push(`${file}: ${message}`);
    }
  }
}

const salon = await read("salong.json");
if (salon) {
  const where = (field) => `salong.json → ${field}`;
  const address = salon.adresse ?? {};
  check(isText(address.gate), where("Gate"), "kan ikke være tomt", address.gate);
  check(
    /^\d{4}$/.test(address.postnummer ?? ""),
    where("Postnummer"),
    "må være fire siffer",
    address.postnummer,
  );
  check(isText(address.sted), where("Poststed"), "kan ikke være tomt", address.sted);
  check(
    isNumber(address.breddegrad, 57, 72),
    where("Breddegrad"),
    "må være et tall i Norge, for eksempel 59.90961",
    address.breddegrad,
  );
  check(
    isNumber(address.lengdegrad, 4, 32),
    where("Lengdegrad"),
    "må være et tall i Norge, for eksempel 10.82474",
    address.lengdegrad,
  );

  check(
    typeof salon.telefon === "string" &&
      /^(\d{8}|\+\d{8,15})$/.test(salon.telefon.replace(/ /g, "")),
    where("Telefon"),
    "må være åtte siffer, eller starte med + og landkode",
    salon.telefon,
  );
  check(
    /^https:\/\/(www\.)?instagram\.com\/[\w.]+\/?$/.test(salon.instagram ?? ""),
    where("Instagram"),
    "må være hele adressen, for eksempel https://www.instagram.com/lash_by_lin/",
    salon.instagram,
  );

  for (const [key, label] of [
    ["hverdager", "Mandag–fredag"],
    ["lordag", "Lørdag"],
    ["sondag", "Søndag"],
  ]) {
    const day = salon.apningstider?.[key];
    if (!day) {
      errors.push(`${where(label)}: mangler`);
      continue;
    }
    check(
      isOptionalBoolean(day.stengt),
      where(`${label} → Stengt`),
      "må være av eller på",
      day.stengt,
    );
    if (day.stengt === true) continue;
    check(isTime(day.fra), where(`${label} → Åpner`), "skrives som 10:00", day.fra);
    check(isTime(day.til), where(`${label} → Stenger`), "skrives som 20:00", day.til);
    if (isTime(day.fra) && isTime(day.til)) {
      check(
        day.til > day.fra,
        where(`${label} → Stenger`),
        "må være etter åpningstidspunktet",
        day.til,
      );
    }
  }

  check(
    isText(salon.epost) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(salon.epost.trim()),
    where("E-post"),
    "må være en gyldig e-postadresse, for eksempel navn@epost.no",
    salon.epost,
  );
  check(
    /^(?:[1-4](?:[.,]\d)?|5(?:[.,]0)?)$/.test(String(salon.snittKarakter ?? "").trim()),
    where("Snittkarakter"),
    "må være et tall fra 1 til 5, for eksempel 5,0 eller 4,9",
    salon.snittKarakter,
  );
  check(
    isWhole(salon.antallOmtaler, 0, 100000),
    where("Antall omtaler"),
    "må være et helt tall",
    salon.antallOmtaler,
  );
  for (const [key, label] of [
    ["norsk", "norsk"],
    ["engelsk", "engelsk"],
  ]) {
    const text = salon.avbestilling?.[key];
    check(isText(text), where(`Avbestilling på ${label}`), "kan ikke være tomt", text);
  }
}

const google = await read("google.json");
if (google) {
  const where = (field) => `Omtaler fra Google → ${field}`;
  check(
    isWhole(google.antallOmtaler, 0, 100000),
    where("Antall omtaler"),
    "må være et helt tall",
    google.antallOmtaler,
  );
  check(
    /^(?:[1-4](?:[.,]\d)?|5(?:[.,]0)?)$/.test(String(google.snittKarakter ?? "").trim()),
    where("Snittkarakter"),
    "må være et tall fra 1 til 5, for eksempel 5,0 eller 4,9",
    google.snittKarakter,
  );
  check(
    /^https:\/\/\S+$/.test(google.lenke ?? ""),
    where("Lenke"),
    "må starte med https://",
    google.lenke,
  );
  // Et tomt sitatfelt i skjemaet kan lagres uten selve listen.
  for (const [index, quote] of (google.sitater ?? []).entries()) {
    for (const [key, label] of [
      ["navn", "Navn"],
      ["norsk", "Sitat på norsk"],
      ["engelsk", "Sitat på engelsk"],
    ]) {
      check(
        isText(quote?.[key]),
        where(`sitat ${index + 1} → ${label}`),
        "kan ikke være tomt",
        quote?.[key],
      );
    }
  }
}

const galleryStyles = ["Klassisk", "Klassisk pluss", "Volum", "Mix / wispy", "Mega volum"];
const eyeColours = [
  "Brune",
  "Mørkebrune",
  "Lysebrune",
  "Nøttebrune",
  "Blå",
  "Blågrå",
  "Grå",
  "Grågrønne",
  "Grønne",
];
const videos = ["brun", "graa", "loft", "mork", "volum"];
const exists = (path) =>
  access(join(project, path)).then(
    () => true,
    () => false,
  );

const gallery = await read("galleri.json");
if (gallery && !(Array.isArray(gallery.bilder) && gallery.bilder.length)) {
  errors.push("galleri.json: galleriet må ha minst ett bilde.");
} else if (gallery) {
  const seen = new Set();
  for (const [index, item] of gallery.bilder.entries()) {
    const where = (field) => `galleri.json → bilde ${index + 1} → ${field}`;
    const file = item?.bilde;

    if (typeof file !== "string" || !file.startsWith("/media/galleri/") || file.includes("..")) {
      check(false, where("Bilde"), "velg et bilde", file);
    } else if (!/\.(jpe?g|png|webp)$/i.test(file)) {
      check(false, where("Bilde"), "må være JPG, PNG eller WebP", file);
    } else {
      check(await exists(file), where("Bilde"), "filen finnes ikke", file);
      check(!seen.has(file), where("Bilde"), "ligger i galleriet to ganger", file);
      seen.add(file);
    }

    check(eyeColours.includes(item?.oyefarge), where("Øyefarge"), "velg en farge", item?.oyefarge);
    check(isOptionalBoolean(item?.loft), where("Vippeløft"), "må være av eller på", item?.loft);
    const style = item?.stil;
    check(
      style === undefined || style === "" || galleryStyles.includes(style),
      where("Stil"),
      `velg en av: ${galleryStyles.join(", ")}`,
      style,
    );
    check(
      !(item?.loft === true && style),
      where("Stil"),
      "kan ikke velges for vippeløft. Fjern stilen, eller slå av vippeløft",
      style,
    );
    for (const [key, label] of [
      ["beskrivelse", "Beskrivelse"],
      ["beskrivelseEngelsk", "Beskrivelse på engelsk"],
    ]) {
      const value = item?.[key];
      check(value === undefined || typeof value === "string", where(label), "må være tekst", value);
    }
    if (item?.video) {
      const known = videos.includes(item.video) && (await exists(`public/video/${item.video}.mp4`));
      check(known, where("video"), "ukjent video", item.video);
    }
  }
}

// Tekstene på sidene. «par» er en tekst på norsk og engelsk, og begge må være fylt ut.
// Formen her må være lik den i .pages.yml.
const par = "par";
const list = (item) => ({ liste: item });
const treatment = { tittel: par, sammendrag: par, beskrivelse: par };
const faqItem = { sporsmal: par, svar: par };
const pageFiles = {
  "sider/forside.json": {
    label: "Forsiden",
    shape: {
      overskrift: par,
      innledning: par,
      behandlinger: {
        overskrift: par,
        vippeextensions: treatment,
        vippeloft: treatment,
        farging: treatment,
      },
      sporsmal: list(faqItem),
    },
  },
  "sider/vippeextensions.json": {
    label: "Vippeextensions",
    shape: {
      overskrift: par,
      innledning: par,
      forTimenOverskrift: par,
      forTimen: par,
      trinn: list({ tittel: par, tekst: par }),
      sporsmal: list(faqItem),
      stiler: Object.fromEntries(
        ["klassisk", "pluss", "volum", "mix", "mega"].map((id) => [
          id,
          { navn: par, beskrivelse: par, passerFor: par, uttrykk: par, utdyping: par },
        ]),
      ),
    },
  },
  "sider/vippeloft.json": {
    label: "Vippeløft",
    shape: { overskrift: par, innledning: par, sporsmal: list(faqItem) },
  },
  "sider/priser.json": {
    label: "Priser",
    shape: {
      overskrift: par,
      kategorier: Object.fromEntries(
        ["nytt", "pafyll", "loft"].map((id) => [id, { tittel: par, innledning: par }]),
      ),
      paafyllFraAndre: faqItem,
      gavekort: { overskrift: par, tekst: par },
    },
  },
  "sider/overskrifter.json": {
    label: "Andre overskrifter",
    shape: {
      galleriLinje1: par,
      galleriLinje2: par,
      kontakt: par,
      omtaler: par,
      omtalerTekst: par,
    },
  },
};

function checkShape(value, shape, where) {
  if (shape === par) {
    for (const language of ["norsk", "engelsk"]) {
      const text = value?.[language];
      check(isText(text), `${where} → ${language}`, "kan ikke være tomt", text);
      check(!isText(text) || text.length <= 1500, `${where} → ${language}`, "er for lang", text);
    }
  } else if (shape.liste) {
    const items = Array.isArray(value) ? value : [];
    check(items.length > 0, where, "må ha minst ett punkt", value);
    items.forEach((item, index) => checkShape(item, shape.liste, `${where} → nr. ${index + 1}`));
  } else {
    for (const [key, inner] of Object.entries(shape)) {
      checkShape(value?.[key], inner, `${where} → ${key}`);
    }
  }
}

for (const [file, { label, shape }] of Object.entries(pageFiles)) {
  const data = await read(file);
  if (data) checkShape(data, shape, label);
}

// Avhukingene som viser et spørsmål fra forsiden på flere sider.
const home = await read("sider/forside.json");
for (const [index, item] of (home?.sporsmal ?? []).entries()) {
  for (const [key, label] of [
    ["paaVippeextensions", "Vis også på Vippeextensions"],
    ["paaVippeloft", "Vis også på Vippeløft"],
    ["paaPriser", "Vis også på Priser"],
  ]) {
    check(
      isOptionalBoolean(item?.[key]),
      `Forsiden → spørsmål ${index + 1} → ${label}`,
      "må være av eller på",
      item?.[key],
    );
  }
}

const pages = ["priser", "galleri", "kontakt", "vippeextensions", "vippeloft"];
const isDate = (value) =>
  typeof value === "string" &&
  /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  !Number.isNaN(Date.parse(`${value}T00:00:00Z`)) &&
  new Date(`${value}T00:00:00Z`).toISOString().startsWith(value);
const filled = (value) => typeof value === "string" && value.trim() !== "";

/** Reglene som gjelder både banneren og meldingen som står klar etter den. */
function checkBanner(banner, name) {
  const where = (field) => `${name} → ${field}`;
  check(typeof banner.aktiv === "boolean", where("På"), "må være av eller på", banner.aktiv);
  check(
    ["rolig", "rosa", "lys", "jul", "nyttar"].includes(banner.stil),
    where("Stil"),
    "må være Rolig, Rosa, Lys, Jul eller Nyttår",
    banner.stil,
  );
  check(
    ["ingen", "bestill", "gavekort", "egen", ...pages].includes(banner.lenke),
    where("Lenke til"),
    "er ikke et av valgene i skjemaet",
    banner.lenke,
  );
  for (const [key, label] of [
    ["visFra", "Vis fra"],
    ["visTil", "Vis til"],
  ]) {
    check(
      !filled(banner[key]) || isDate(banner[key]),
      where(label),
      "må være en dato, for eksempel 2026-12-24, eller tom",
      banner[key],
    );
  }
  check(
    !filled(banner.visFra) || !filled(banner.visTil) || banner.visFra <= banner.visTil,
    where("Vis til"),
    "kan ikke være før «Vis fra»",
    banner.visTil,
  );
  for (const language of ["norsk", "engelsk"]) {
    const text = banner.tekst?.[language];
    const link = banner.lenkeTekst?.[language];
    check(
      !banner.aktiv || isText(text),
      where(`Tekst (${language})`),
      "kan ikke være tomt når banneren er på",
      text,
    );
    check(
      !filled(text) || text.length <= 120,
      where(`Tekst (${language})`),
      "er for lang, bruk høyst 120 tegn",
      text,
    );
    check(
      !filled(link) || link.length <= 40,
      where(`Lenketekst (${language})`),
      "er for lang, bruk høyst 40 tegn",
      link,
    );
    check(
      !banner.aktiv || banner.lenke === "ingen" || isText(link),
      where(`Lenketekst (${language})`),
      "kan ikke være tom når banneren har en lenke",
      link,
    );
  }
  check(
    !banner.aktiv || banner.lenke !== "egen" || /^https:\/\/\S+$/.test(banner.lenkeAdresse ?? ""),
    where("Egen adresse"),
    "må starte med https:// når «Egen adresse» er valgt",
    banner.lenkeAdresse,
  );
}

const banner = await read("banner.json");
if (banner) {
  checkBanner(banner, "Banner");
  check(
    banner.sno === undefined || typeof banner.sno === "boolean",
    "Banner → Snøfall",
    "må være av eller på",
    banner.sno,
  );
  // En tom «neste melding» er lov. Skjemaet lagrer den slik når ingenting er fylt ut.
  if (banner.neste?.aktiv) checkBanner(banner.neste, "Banner → Neste melding");
}

if (errors.length) {
  console.error(`\nInnholdet har ${errors.length} feil, så siden ble ikke publisert:\n`);
  console.error(errors.map((error) => `  • ${error}`).join("\n"));
  console.error("\nRett feltene i skjemaet og lagre på nytt.\n");
  process.exit(1);
}

console.log("Innholdet er kontrollert");
