// Galleriet slik det er satt opp i content/galleri.json (redigeres i skjemaet).
// Bildefilene og gallery.generated.json lages av scripts/prepare-gallery.mjs før bygg og dev.
import type { EyeKey } from "@/i18n/nb";
import content from "../../content/galleri.json";
import images from "./gallery.generated.json";

/**
 * Et bilde eller et kort klipp. For bilder er <src>.webp og <src>-640.webp filene. For klipp er
 * <src>.mp4 videoen (uten lyd) og <src>.webp stillbildet som vises før den spilles.
 * Det er ingen stilnavn her, bare skillet mellom extensions og løft.
 */
export type GalleryItem = {
  src: string;
  width: number;
  height: number;
  /** Et kvadrat med ett øye. */
  thumb: string;
  /** Øyefargen, brukt som bildetekst. */
  eyes: EyeKey;
  loft: boolean;
  video: boolean;
  /** Tom når ingen beskrivelse er skrevet. */
  alt: { nb: string; en: string };
};

/** Valgene i skjemaet og hva de heter i ordbøkene. */
const eyeColours: Record<string, EyeKey> = {
  Brune: "brown",
  Mørkebrune: "darkBrown",
  Lysebrune: "lightBrown",
  Nøttebrune: "hazel",
  Blå: "blue",
  Blågrå: "blueGrey",
  Grå: "grey",
  Grågrønne: "greyGreen",
  Grønne: "green",
};

type Entry = {
  bilde: string;
  oyefarge: string;
  loft?: boolean;
  beskrivelse?: string;
  beskrivelseEngelsk?: string;
  video?: string;
};

type ImageFiles = Pick<GalleryItem, "src" | "width" | "height" | "thumb">;

export const galleryItems: GalleryItem[] = (content.bilder as Entry[]).map((entry) => ({
  ...(images as Record<string, ImageFiles>)[entry.bilde],
  eyes: eyeColours[entry.oyefarge],
  loft: Boolean(entry.loft),
  video: Boolean(entry.video),
  alt: { nb: entry.beskrivelse?.trim() ?? "", en: entry.beskrivelseEngelsk?.trim() ?? "" },
}));
