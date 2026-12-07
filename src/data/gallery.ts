import { photos, type PhotoInfo } from "@/data/siteContent";

/**
 * Et bilde eller et kort klipp. For klipp er <src>.mp4 videoen (uten lyd)
 * og <src>.webp stillbildet som vises før den spilles.
 * Det er ingen stilnavn her, bare skillet mellom extensions og løft.
 */
export type GalleryItem = PhotoInfo & {
  /** Øyefargen, brukt som bildetekst. */
  eyes: string;
  /** Navnet på miniatyren, /img/studio/<thumb>-t.webp: et kvadrat med ett øye. */
  thumb: string;
  video?: boolean;
  loft?: boolean;
};

const photo = (name: string, width: number, height: number, alt: string) => ({
  src: `/img/galleri/${name}`,
  width,
  height,
  alt,
});

const clip = (name: string, width: number, height: number, alt: string) => ({
  src: `/video/${name}`,
  width,
  height,
  alt,
  video: true as const,
});

export const clips = {
  volume: clip("volum", 576, 338, "Video: brune øyne med lange, fyldige vippeextensions"),
  grey: clip("graa", 720, 690, "Video: grå øyne med buede vippeextensions"),
  dark: clip("mork", 960, 564, "Video: brune øyne med lange vippeextensions"),
  brown: clip("brun", 800, 668, "Video: brunt øye med fyldige vippeextensions"),
  lift: clip("loft", 960, 480, "Video: brune øyne etter vippeløft"),
};

export const galleryPhotos = {
  bothGrey: photo("1215", 1300, 740, "Blågrå øyne med buede vippeextensions"),
};

/**
 * Nærbilde av ett øye. Filene i img/studio er beskåret likt (4:5), så øyet står på
 * samme sted og er like stort i alle.
 */
const closeUp = (thumb: string, eyes: string, alt: string): GalleryItem => ({
  src: `/img/studio/${thumb}`,
  width: 880,
  height: 1100,
  alt,
  eyes,
  thumb,
});

/** Begge øyne og klipp vises i sin egen form, så ingenting kuttes. */
const whole = (media: PhotoInfo, thumb: string, eyes: string): GalleryItem => ({
  ...media,
  thumb,
  eyes,
});

const lift = (item: GalleryItem): GalleryItem => ({ ...item, loft: true });

// Rekkefølgen veksler mellom øyefarger, nærbilder, begge øyne og klipp.
export const galleryItems: GalleryItem[] = [
  closeUp("3", "Brune øyne", photos.brownFull.alt),
  closeUp("2", "Blå øyne", photos.blueDense.alt),
  closeUp("1", "Brune øyne", photos.brownWinged.alt),
  closeUp("1214", "Grå øyne", "Grått øye med tette, buede vippeextensions"),
  closeUp("4", "Brune øyne", photos.brownAiry.alt),
  closeUp("4511", "Grågrønne øyne", "Grågrønt øye med fyldige, buede vippeextensions"),
  whole(clips.brown, "brun", "Brune øyne"),
  closeUp("8496", "Nøttebrune øyne", "Nøttebrunt øye med naturlige vippeextensions"),
  whole(galleryPhotos.bothGrey, "1215", "Blågrå øyne"),
  closeUp("8499", "Grå øyne", "Grått øye med lange vippeextensions i naturlig stil"),
  closeUp("8396", "Mørkebrune øyne", "Mørkebrunt øye med svært fyldige vippeextensions"),
  whole(clips.volume, "volum", "Brune øyne"),
  whole(
    photo("4382", 1162, 937, "Grønt øye med lange, spisse vippeextensions"),
    "4382",
    "Grønne øyne",
  ),
  closeUp("8398", "Brune øyne", "Brunt øye med tette, mørke vippeextensions"),
  whole(clips.grey, "graa", "Grå øyne"),
  closeUp("8500", "Grå øyne", "Grått øye med lette, brune vippeextensions"),
  whole(
    photo("2528", 1300, 674, "Brune øyne med vippeextensions som er lengst ytterst"),
    "2528",
    "Brune øyne",
  ),
  lift(closeUp("8417", "Brune øyne", "Brunt øye etter vippeløft, med vippene bøyd oppover")),
  lift(whole(clips.lift, "loft", "Brune øyne")),
  lift(whole(photos.naturalCurl, "loft-bilde", "Brune øyne")),
  whole(clips.dark, "mork", "Brune øyne"),
  whole(
    photo("4513", 1300, 553, "Grågrønne øyne med fyldige vippeextensions"),
    "4513",
    "Grågrønne øyne",
  ),
  whole(
    photo("1132", 1300, 730, "Blågrå øyne med lange, mørke vippeextensions"),
    "1132",
    "Blågrå øyne",
  ),
  closeUp("blaa", "Blå øyne", photos.blueLong.alt),
  whole(
    photo("8498", 1300, 575, "Grå øyne med myke, naturlige vippeextensions"),
    "8498",
    "Grå øyne",
  ),
  whole(photos.naturalDark, "naturlig", "Lysebrune øyne"),
];
