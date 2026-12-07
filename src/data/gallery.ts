import { photos, type PhotoInfo } from "@/data/siteContent";
import type { AltKey, EyeKey } from "@/i18n/nb";

/**
 * Et bilde eller et kort klipp. For klipp er <src>.mp4 videoen (uten lyd)
 * og <src>.webp stillbildet som vises før den spilles.
 * Det er ingen stilnavn her, bare skillet mellom extensions og løft.
 */
export type GalleryItem = PhotoInfo & {
  /** Øyefargen, brukt som bildetekst. */
  eyes: EyeKey;
  /** Navnet på miniatyren, /img/studio/<thumb>-t.webp: et kvadrat med ett øye. */
  thumb: string;
  video?: boolean;
  loft?: boolean;
};

const photo = (name: string, width: number, height: number, altKey: AltKey) => ({
  src: `/img/galleri/${name}`,
  width,
  height,
  altKey,
});

const clip = (name: string, width: number, height: number, altKey: AltKey) => ({
  src: `/video/${name}`,
  width,
  height,
  altKey,
  video: true as const,
});

export const clips = {
  volume: clip("volum", 576, 338, "videoVolume"),
  grey: clip("graa", 720, 690, "videoGrey"),
  dark: clip("mork", 960, 564, "videoDark"),
  brown: clip("brun", 800, 668, "videoBrown"),
  lift: clip("loft", 960, 480, "videoLift"),
};

export const galleryPhotos = {
  bothGrey: photo("1215", 1300, 740, "photo1215"),
  bothBrown: photo("2528", 1300, 674, "photo2528"),
};

/**
 * Nærbilde av ett øye. Filene i img/studio er beskåret likt (4:5), så øyet står på
 * samme sted og er like stort i alle.
 */
const closeUp = (thumb: string, eyes: EyeKey, altKey: AltKey): GalleryItem => ({
  src: `/img/studio/${thumb}`,
  width: 880,
  height: 1100,
  altKey,
  eyes,
  thumb,
});

/** Begge øyne og klipp vises i sin egen form, så ingenting kuttes. */
const whole = (media: PhotoInfo, thumb: string, eyes: EyeKey): GalleryItem => ({
  ...media,
  thumb,
  eyes,
});

const lift = (item: GalleryItem): GalleryItem => ({ ...item, loft: true });

// Rekkefølgen veksler mellom øyefarger, nærbilder, begge øyne og klipp.
export const galleryItems: GalleryItem[] = [
  closeUp("3", "brown", "brownFull"),
  closeUp("2", "blue", "blueDense"),
  closeUp("1", "brown", "brownWinged"),
  closeUp("1214", "grey", "photo1214"),
  closeUp("4", "brown", "brownAiry"),
  closeUp("4511", "greyGreen", "photo4511"),
  whole(clips.brown, "brun", "brown"),
  closeUp("8496", "hazel", "photo8496"),
  whole(galleryPhotos.bothGrey, "1215", "blueGrey"),
  closeUp("8499", "grey", "photo8499"),
  closeUp("8396", "darkBrown", "photo8396"),
  whole(clips.volume, "volum", "brown"),
  whole(photo("4382", 1162, 937, "photo4382"), "4382", "green"),
  closeUp("8398", "brown", "photo8398"),
  whole(clips.grey, "graa", "grey"),
  closeUp("8500", "grey", "photo8500"),
  whole(galleryPhotos.bothBrown, "2528", "brown"),
  lift(closeUp("8417", "brown", "photo8417")),
  lift(whole(clips.lift, "loft", "brown")),
  lift(whole(photos.naturalCurl, "loft-bilde", "brown")),
  whole(clips.dark, "mork", "brown"),
  whole(photo("4513", 1300, 553, "photo4513"), "4513", "greyGreen"),
  whole(photo("1132", 1300, 730, "photo1132"), "1132", "blueGrey"),
  closeUp("blaa", "blue", "blueLong"),
  whole(photo("8498", 1300, 575, "photo8498"), "8498", "grey"),
  whole(photos.naturalDark, "naturlig", "lightBrown"),
];
