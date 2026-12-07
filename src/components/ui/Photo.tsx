import type { ImgHTMLAttributes } from "react";
import type { PhotoInfo } from "@/data/siteContent";
import { useI18n } from "@/i18n";

type Props = Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "src" | "srcSet" | "width" | "height" | "alt"
> & {
  photo: PhotoInfo;
  /** Hvor bredt bildet vises, slik at nettleseren kan velge riktig fil. */
  sizes: string;
};

export default function Photo({ photo, ...props }: Props) {
  const { t } = useI18n();

  return (
    <img
      src={`${photo.src}.webp`}
      srcSet={`${photo.src}-640.webp 640w, ${photo.src}.webp ${photo.width}w`}
      width={photo.width}
      height={photo.height}
      alt={t.alt[photo.altKey]}
      {...props}
    />
  );
}
