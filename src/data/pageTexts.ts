// Tekstene på sidene som endres i skjemaene (.pages.yml): overskrifter, innledninger,
// spørsmål og svar og behandlingsbeskrivelser. Hver tekst har en norsk og en engelsk versjon.
// Knapper, meny, samtykke og personvern ligger fortsatt i src/i18n.
import type { TimmaLanguage } from "@/data/siteContent";
import forside from "../../content/sider/forside.json";
import overskrifter from "../../content/sider/overskrifter.json";
import priser from "../../content/sider/priser.json";
import vippeextensions from "../../content/sider/vippeextensions.json";
import vippeloft from "../../content/sider/vippeloft.json";

type Pair = { norsk: string; engelsk: string };

/** Sidene et spørsmål fra forsiden også kan vises på. Velges i skjemaet. */
type SharedPage = "paaVippeextensions" | "paaVippeloft" | "paaPriser";
type HomeQuestion = { sporsmal: Pair; svar: Pair } & Partial<Record<SharedPage, boolean>>;

export const pageTexts = (language: TimmaLanguage) => {
  const pick = (text: Pair) => (language === "en" ? text.engelsk : text.norsk);
  const faq = (item: { sporsmal: Pair; svar: Pair }) => ({
    q: pick(item.sporsmal),
    a: pick(item.svar),
  });
  const treatment = (item: typeof forside.behandlinger.vippeextensions) => ({
    title: pick(item.tittel),
    summary: pick(item.sammendrag),
    description: pick(item.beskrivelse),
  });
  const style = (item: {
    navn: Pair;
    beskrivelse: Pair;
    passerFor: Pair;
    uttrykk: Pair;
    utdyping: Pair;
  }) => ({
    name: pick(item.navn),
    description: pick(item.beskrivelse),
    suits: pick(item.passerFor),
    look: pick(item.uttrykk),
    more: pick(item.utdyping),
  });
  const category = (item: { tittel: Pair; innledning: Pair }) => ({
    title: pick(item.tittel),
    intro: pick(item.innledning),
  });

  const shared = (page: SharedPage) =>
    (forside.sporsmal as HomeQuestion[]).filter((item) => item[page]).map(faq);

  return {
    home: { heading: pick(forside.overskrift), intro: pick(forside.innledning) },
    /** Spørsmålene om tid og fjerning legges inn i nb.ts og en.ts, siden de bruker tider og priser. */
    homeFaqs: forside.sporsmal.map(faq),
    services: {
      heading: pick(forside.behandlinger.overskrift),
      extensions: treatment(forside.behandlinger.vippeextensions),
      lift: treatment(forside.behandlinger.vippeloft),
      tint: treatment(forside.behandlinger.farging),
    },
    styles: {
      klassisk: style(vippeextensions.stiler.klassisk),
      pluss: style(vippeextensions.stiler.pluss),
      volum: style(vippeextensions.stiler.volum),
      mix: style(vippeextensions.stiler.mix),
      mega: style(vippeextensions.stiler.mega),
    },
    extensionsPage: {
      heading: pick(vippeextensions.overskrift),
      intro: pick(vippeextensions.innledning),
      beforeHeading: pick(vippeextensions.forTimenOverskrift),
      before: pick(vippeextensions.forTimen),
      steps: vippeextensions.trinn.map((step) => ({
        title: pick(step.tittel),
        text: pick(step.tekst),
      })),
      faqs: [...vippeextensions.sporsmal.map(faq), ...shared("paaVippeextensions")],
      /** Kommer etter spørsmålet om fjerning. Begge deles med prissiden. */
      closingFaqs: [faq(priser.paafyllFraAndre), faq(priser.gavekort)],
    },
    liftPage: {
      heading: pick(vippeloft.overskrift),
      intro: pick(vippeloft.innledning),
      faqs: [...vippeloft.sporsmal.map(faq), ...shared("paaVippeloft"), faq(priser.gavekort)],
    },
    prices: {
      heading: pick(priser.overskrift),
      refillPolicy: pick(priser.paafyllFraAndre.svar),
      /** Påfyll fra andre salonger står alt under «Godt å vite», så det gjentas ikke her. */
      faqs: [...shared("paaPriser"), faq(priser.gavekort)],
      categories: {
        nytt: category(priser.kategorier.nytt),
        pafyll: category(priser.kategorier.pafyll),
        loft: category(priser.kategorier.loft),
      },
    },
    giftCard: { heading: pick(priser.gavekort.overskrift), text: pick(priser.gavekort.tekst) },
    /** To linjer på laptop, én på mobil. */
    galleryHeading: [pick(overskrifter.galleriLinje1), pick(overskrifter.galleriLinje2)],
    contactHeading: pick(overskrifter.kontakt),
    reviewsHeading: pick(overskrifter.omtaler),
    reviewsIntro: pick(overskrifter.omtalerTekst),
  };
};

/** Spørsmålet om tid kommer som nummer tre, og spørsmålet om fjerning sist. */
export const withHomeFaqs = <T extends { q: string; a: string }>(
  faqs: T[],
  timeFaq: T[],
  removalFaq: T[],
) => [...faqs.slice(0, 2), ...timeFaq, ...faqs.slice(2), ...removalFaq];
