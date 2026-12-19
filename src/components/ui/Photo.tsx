import type { ImgHTMLAttributes } from "react";
import type { ImageFile, PhotoInfo } from "@/data/siteContent";
import { useI18n } from "@/i18n";

type Props = Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "src" | "srcSet" | "width" | "height" | "alt"
> & {
  /** Faste bilder har en nøkkel i ordbøkene. Galleribilder har teksten med seg. */
  photo: PhotoInfo | (ImageFile & { alt: string });
  /** Hvor bredt bildet vises, slik at nettleseren kan velge riktig fil. */
  sizes: string;
};

export default function Photo({ photo, className = "", ...props }: Props) {
  const { t } = useI18n();

  return (
    <img
      src={`${photo.src}.webp`}
      srcSet={`${photo.src}-640.webp 640w, ${photo.src}.webp ${photo.width}w`}
      width={photo.width}
      height={photo.height}
      alt={"altKey" in photo ? t.alt[photo.altKey] : photo.alt}
      // Myk farge til bildet er lastet, så det ikke blir tomme hull når man blar raskt.
      className={`bg-mist/20 ${className}`}
      {...props}
    />
  );
}
