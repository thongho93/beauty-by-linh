import { useEffect, useRef, useState } from "react";
import type { PhotoInfo } from "@/data/siteContent";
import { useMediaQuery } from "@/hooks/useMediaQuery";

type Props = {
  clip: PhotoInfo;
  /** Klasser på selve videoen. */
  className?: string;
  /** Gjør videoen til en knapp, for eksempel for å vise den stor. */
  onOpen?: () => void;
  /** Stopper avspillingen mens noe annet dekker klippet. */
  suspended?: boolean;
  wrapperClassName?: string;
};

/**
 * Kort klipp uten lyd. Spiller bare mens det synes på skjermen, kan alltid stoppes,
 * og starter ikke av seg selv hvis man har bedt om redusert bevegelse.
 */
export default function Clip({
  clip,
  className = "",
  onOpen,
  suspended = false,
  wrapperClassName = "",
}: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(false);
  /** Det man selv har valgt med knappen. null betyr ikke valgt. */
  const [choice, setChoice] = useState<boolean | null>(null);
  const shouldPlay = visible && !suspended && (choice ?? !reducedMotion);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.4,
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (!shouldPlay) {
      video.pause();
      return;
    }
    // React setter ikke alltid muted i tide, og uten den nekter nettleseren å spille.
    video.muted = true;
    // Nekter nettleseren likevel (strømsparing), står stillbildet og knappen igjen.
    video.play().catch(() => {});
  }, [shouldPlay]);

  const video = (
    <video
      ref={ref}
      src={`${clip.src}.mp4`}
      poster={`${clip.src}.webp`}
      width={clip.width}
      height={clip.height}
      aria-label={clip.alt}
      muted
      loop
      playsInline
      preload="none"
      onPlay={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
      className={className}
    />
  );

  // Spiller eller stopper direkte, siden nettleseren selv kan ha pauset videoen.
  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    setChoice(!playing);
    if (playing) video.pause();
    else video.play().catch(() => {});
  };

  return (
    <div className={`relative ${wrapperClassName}`}>
      {onOpen ? (
        <button type="button" onClick={onOpen} className="block h-full w-full">
          {video}
        </button>
      ) : (
        video
      )}
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Stopp videoen" : "Spill av videoen"}
        className="absolute right-2 bottom-2 flex h-11 w-11 items-center justify-center rounded-full bg-night/70 text-ivory"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d={playing ? "M7 5h3.5v14H7zM13.500 5H17v14h-3.500z" : "M8 5l11 7-11 7z"} />
        </svg>
      </button>
    </div>
  );
}
