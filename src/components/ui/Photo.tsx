import type { ImgHTMLAttributes } from "react";
import type { PhotoInfo } from "@/data/siteContent";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet" | "width" | "height"> & {
  photo: PhotoInfo;
  /** Hvor bredt bildet vises, slik at nettleseren kan velge riktig fil. */
  sizes: string;
};

export default function Photo({ photo, alt = photo.alt, ...props }: Props) {
  return (
    <img
      src={`${photo.src}.webp`}
      srcSet={`${photo.src}-640.webp 640w, ${photo.src}.webp ${photo.width}w`}
      width={photo.width}
      height={photo.height}
      alt={alt}
      {...props}
    />
  );
}
