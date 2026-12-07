import { photos, type PhotoInfo } from "@/data/siteContent";

/**
 * Et bilde eller et kort klipp. For klipp er <src>.mp4 videoen (uten lyd)
 * og <src>.webp stillbildet som vises før den spilles.
 * Det er ingen stilnavn her, bare skillet mellom extensions og løft.
 */
export type GalleryItem = PhotoInfo & { video?: boolean; loft?: boolean };

const photo = (name: string, width: number, height: number, alt: string): GalleryItem => ({
  src: `/img/galleri/${name}`,
  width,
  height,
  alt,
});

const clip = (name: string, width: number, height: number, alt: string): GalleryItem => ({
  src: `/video/${name}`,
  width,
  height,
  alt,
  video: true,
});

export const clips = {
  volume: clip("volum", 576, 338, "Video: brune øyne med lange, fyldige vippeextensions"),
  grey: clip("graa", 720, 690, "Video: grå øyne med buede vippeextensions"),
  dark: clip("mork", 960, 564, "Video: brune øyne med lange vippeextensions"),
  brown: clip("brun", 800, 668, "Video: brunt øye med fyldige vippeextensions"),
  lift: { ...clip("loft", 960, 480, "Video: brune øyne etter vippeløft"), loft: true },
};

export const galleryPhotos = {
  bothGrey: photo("1215", 1300, 740, "Blågrå øyne med buede vippeextensions"),
};

// Rekkefølgen er satt så brede og kvadratiske felt går opp i rader uten hull.
export const galleryItems: GalleryItem[] = [
  photos.brownWinged,
  galleryPhotos.bothGrey,
  photo("8398", 1300, 1289, "Brunt øye med tette, mørke vippeextensions"),
  photos.blueDense,
  photo("4511", 1300, 1129, "Grågrønt øye med fyldige, buede vippeextensions"),
  clips.volume,
  photo("8496", 1268, 1268, "Nøttebrunt øye med naturlige vippeextensions"),
  clips.grey,
  photo("2528", 1300, 674, "Brune øyne med vippeextensions som er lengst ytterst"),
  {
    ...photo("8417", 1300, 1019, "Brunt øye etter vippeløft, med vippene bøyd oppover"),
    loft: true,
  },
  { ...photos.naturalCurl, loft: true },
  clips.dark,
  photos.brownFull,
  photos.blueLong,
  photo("4513", 1300, 553, "Grågrønne øyne med fyldige vippeextensions"),
  clips.brown,
  clips.lift,
  photo("1132", 1300, 730, "Blågrå øyne med lange, mørke vippeextensions"),
  photos.brownAiry,
  photo("8500", 1300, 1092, "Grått øye med lette, brune vippeextensions"),
  photo("8498", 1300, 575, "Grå øyne med myke, naturlige vippeextensions"),
  photo("1214", 1300, 1243, "Grått øye med tette, buede vippeextensions"),
  photos.naturalDark,
  photo("4382", 1162, 937, "Grønt øye med lange, spisse vippeextensions"),
  photo("8396", 1066, 1145, "Mørkebrunt øye med svært fyldige vippeextensions"),
  photo("8499", 1300, 1219, "Grått øye med lange vippeextensions i naturlig stil"),
];
