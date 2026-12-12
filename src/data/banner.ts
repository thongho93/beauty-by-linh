// Banneren på forsiden. Innholdet ligger i content/banner.json og endres i Pages CMS.
// Datoene gjelder hele dager i norsk tid.
import banner from "../../content/banner.json";
import type { PageKey } from "@/i18n/routes";

export type BannerStyle = "rolig" | "rosa" | "lys" | "jul";
export type BannerLink = "ingen" | "bestill" | "gavekort" | "egen" | PageKey;

type Pair = { norsk: string; engelsk: string };

const content = banner as {
  aktiv: boolean;
  stil: BannerStyle;
  sno?: boolean;
  tekst: Pair;
  lenke: BannerLink;
  lenkeAdresse?: string | null;
  lenkeTekst: Pair;
  visFra?: string | null;
  visTil?: string | null;
};

/** Dagens dato i Norge som åååå-mm-dd, slik at den kan sammenlignes som tekst. */
export function todayInNorway(now = new Date()) {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Oslo" }).format(now);
}

/** Om datoene tillater at banneren vises i dag. Tomme datoer betyr ingen grense. */
export function isWithinDates(today: string) {
  const { visFra, visTil } = content;
  return (!visFra || today >= visFra) && (!visTil || today <= visTil);
}

/** Snøfall på hele nettsiden. Bruker de samme datoene som banneren. */
export const snowEnabled = (today: string) => content.sno === true && isWithinDates(today);

export const bannerContent = content;

/** Lukkingen huskes per tekst, så en ny melding vises selv om den forrige ble lukket. */
export const bannerKey = `banner:${content.tekst.norsk}|${content.tekst.engelsk}`;
