// Sammenligner prislisten på nettsiden med det Timma viser kundene: navn, pris, tid,
// avbestilling og gavekortbeløp. Kjør den for hånd: npm run check-timma
//
// Skriptet leser de samme åpne dataene som Timmas bestillingsside henter selv. Det er ikke en
// dokumentert tjeneste, så den kan endre seg uten varsel. Derfor er skriptet ikke en del av
// bygget: Timma som er nede eller endret skal aldri stoppe nettsiden.
//
// Avslutter med 0 når alt stemmer, 1 når noe avviker og 2 når sjekken ikke lot seg kjøre.
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const project = fileURLToPath(new URL("..", import.meta.url));
const slug = "lashesbylinh";
const url = `https://bestill.timma.no/api/customers/withservices/slug/${slug}/public?subCategories=true&app=online-booking-v3`;

const readJson = async (file) => JSON.parse(await readFile(join(project, "content", file), "utf8"));

function cannotRun(reason) {
  console.error(`Kunne ikke sjekke Timma: ${reason}`);
  console.error("Timma kan ha endret dataene sine, eller være utilgjengelig. Prøv igjen senere.");
  process.exit(2);
}

async function fetchTimma() {
  let response;
  try {
    response = await fetch(url, { signal: AbortSignal.timeout(20_000) });
  } catch (error) {
    cannotRun(`${error.message}`);
  }
  if (!response.ok) cannotRun(`Timma svarte ${response.status}.`);
  const data = await response.json().catch(() => cannotRun("svaret var ikke JSON."));
  const groups = data?.subCategories;
  if (!Array.isArray(groups)) cannotRun("fant ikke listen over tjenester (subCategories).");
  const services = groups.flatMap((group) => group.services ?? []);
  if (services.length === 0) cannotRun("tjenestelisten var tom.");
  for (const service of services) {
    if (typeof service.nameNo !== "string" || typeof service.price !== "number") {
      cannotRun("en tjeneste mangler navn eller pris i det formatet jeg kjenner.");
    }
  }
  return { data, services };
}

const { data, services } = await fetchTimma();
const problems = [];
const notes = [];
let checked = 0;

// Prislisten: én fil per gruppe, én oppføring per behandling.
const priceFiles = ["nytt-sett.json", "pafyll.json", "loft-og-farge.json"];
const matched = new Set();

// Lenken markerer teksten i Timma-listen, så det holder at navnet her er starten av navnet der.
// Timma legger noen ganger til en forklaring i parentes, for eksempel «(Tilleggstjeneste)».
const sameName = (timmaName, name) => {
  const a = timmaName.trim().toLowerCase();
  const b = name.trim().toLowerCase();
  return a === b || a.startsWith(b);
};
const findService = (name) =>
  services.find((service) => service.nameNo.trim().toLowerCase() === name.trim().toLowerCase()) ??
  services.find((service) => sameName(service.nameNo, name));

for (const file of priceFiles) {
  const items = await readJson(`priser/${file}`);
  for (const [id, item] of Object.entries(items)) {
    checked += 1;
    const label = `${item.navn} (${id}, content/priser/${file})`;
    const service = findService(item.timma);
    if (!service) {
      problems.push(
        `${label}: «${item.timma}» finnes ikke hos Timma. Er tjenesten omdøpt eller fjernet?`,
      );
      continue;
    }
    matched.add(service);

    // Timma oppgir øre. Kunden ser clientDuration. «duration» er salongens egen tid.
    const timmaPrice = service.price / 100;
    if (timmaPrice !== item.pris) {
      problems.push(`${label}: pris ${item.pris} kr her, ${timmaPrice} kr hos Timma.`);
    }
    const timmaMinutes = service.clientDuration ?? service.duration;
    if (timmaMinutes !== item.minutter) {
      problems.push(`${label}: ${item.minutter} min her, ${timmaMinutes} min hos Timma.`);
    }
    if (service.nameEn && !sameName(service.nameEn, item.timmaEngelsk)) {
      problems.push(
        `${label}: engelsk navn er «${item.timmaEngelsk}» her og «${service.nameEn}» hos Timma. Tekstlenken på den engelske siden finner ikke tjenesten.`,
      );
    }
    if (service.hideFromWebReservation && !item.skjult) {
      problems.push(`${label}: skjult for nettbestilling hos Timma, men vises her.`);
    }
  }
}

for (const service of services) {
  if (!matched.has(service) && !service.hideFromWebReservation) {
    notes.push(
      `«${service.nameNo}» (${service.price / 100} kr, ${service.clientDuration ?? service.duration} min) finnes hos Timma, men ikke i prislisten.`,
    );
  }
}

// Avbestilling: tall i teksten på nettsiden mot reglene hos Timma.
const salon = await readJson("salong.json");
const hoursRule = data.webCancellationCloses;
const percentRule = data.cancellationPaymentPercent;
for (const [language, text] of Object.entries(salon.avbestilling)) {
  checked += 1;
  const hours = Number(text.match(/(\d+)\s*(?:timer|hours)/i)?.[1]);
  const percent = Number(text.match(/(\d+)\s*(?:%|prosent|percent)/i)?.[1]);
  if (hoursRule != null && hours !== hoursRule) {
    problems.push(
      `Avbestilling (${language}): ${hours || "ingen"} timer her, ${hoursRule} timer hos Timma.`,
    );
  }
  if (percentRule != null && percent !== percentRule) {
    problems.push(
      `Avbestilling (${language}): ${percent || "ingen"} % her, ${percentRule} % hos Timma.`,
    );
  }
}

// Gavekort: hvert beløp Timma tilbyr skal stå i teksten eller svaret, og ingen andre.
const { tekst, svar } = (await readJson("sider/priser.json")).gavekort;
const normalised = (text) => text.replace(/(\d)[\s ,](?=\d{3}(?!\d))/g, "$1");
const timmaAmounts = (data.giftCardShopValueOptions ?? []).map((amount) => amount / 100);
if (timmaAmounts.length > 0) {
  for (const language of Object.keys(svar)) {
    const text = `${tekst[language]} ${svar[language]}`;
    checked += 1;
    const written = [...normalised(text).matchAll(/(?<![\d.])(\d{3,4})(?![\d%])/g)].map((m) =>
      Number(m[1]),
    );
    const missing = timmaAmounts.filter((amount) => !written.includes(amount));
    const extra = written.filter((amount) => !timmaAmounts.includes(amount) && amount >= 100);
    if (missing.length > 0 || extra.length > 0) {
      problems.push(
        `Gavekort (${language}): teksten nevner ${written.join(", ") || "ingen beløp"}, Timma tilbyr ${timmaAmounts.join(", ")}.`,
      );
    }
  }
}

console.log(`Sjekket ${checked} punkter mot Timma (${services.length} tjenester der).`);
if (notes.length > 0) {
  console.log("\nTil info:");
  for (const note of notes) console.log(`  - ${note}`);
}
if (problems.length > 0) {
  console.log(`\n${problems.length} avvik:`);
  for (const problem of problems) console.log(`  - ${problem}`);
  console.log("\nRett det som er feil under Priser i Pages CMS, og kjør sjekken på nytt.");
  process.exit(1);
}
console.log("Alt stemmer med Timma.");
