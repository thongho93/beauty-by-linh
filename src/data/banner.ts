// Banneren på forsiden. Innholdet ligger i content/banner.json og endres i Pages CMS.
// Datoene gjelder hele dager i norsk tid.
import banner from "../../content/banner.json";
import type { PageKey } from "@/i18n/routes";

export type BannerStyle = "rolig" | "rosa" | "lys" | "jul" | "nyttar";
export type BannerLink = "ingen" | "bestill" | "gavekort" | "egen" | PageKey;

type Pair = { norsk: string; engelsk: string };

export type BannerMessage = {
  aktiv: boolean;
  stil: BannerStyle;
  tekst: Pair;
  lenke: BannerLink;
  lenkeAdresse?: string | null;
  lenkeTekst: Pair;
  visFra?: string | null;
  visTil?: string | null;
};

const content = banner as BannerMessage & { sno?: boolean; neste?: BannerMessage };

/** Banneren, og den som står klar til å ta over etter den. */
export const messages: (BannerMessage | undefined)[] = [content, content.neste];

/** Dagens dato i Norge som åååå-mm-dd, slik at den kan sammenlignes som tekst. */
export function todayInNorway(now = new Date()) {
  // Bare på utviklingsmaskinen: ?dato=2026-12-28 viser siden slik den blir den dagen.
  if (import.meta.env.DEV && typeof window !== "undefined") {
    const preview = new URLSearchParams(window.location.search).get("dato");
    if (preview) return preview;
  }
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Oslo" }).format(now);
}

/** Om datoene tillater at meldingen vises i dag. Tomme datoer betyr ingen grense. */
function isWithinDates(today: string, { visFra, visTil }: BannerMessage) {
  return (!visFra || today >= visFra) && (!visTil || today <= visTil);
}

/** Hvilken melding i `messages` som vises i dag, eller null. Den første går foran. */
export function currentBanner(today: string) {
  const index = messages.findIndex((message) => message?.aktiv && isWithinDates(today, message));
  return index === -1 ? null : index;
}

/** Snøfall på hele nettsiden. Bruker de samme datoene som den første banneren. */
export const snowEnabled = (today: string) => content.sno === true && isWithinDates(today, content);

export const hasSnow = content.sno === true;

/** Lukkingen huskes per tekst, så en ny melding vises selv om den forrige ble lukket. */
export const bannerKey = ({ tekst }: BannerMessage) => `banner:${tekst.norsk}|${tekst.engelsk}`;
