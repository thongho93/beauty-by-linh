import type { LashStyle } from "@/data/siteContent";
import { useI18n } from "@/i18n";

const NATURAL_LASHES = 9;

function strand(x: number, y: number, angle: number, length: number, curl: number) {
  const a = (angle * Math.PI) / 180;
  const b = ((angle + curl) * Math.PI) / 180;
  const midX = x + Math.sin(a) * length * 0.55;
  const midY = y - Math.cos(a) * length * 0.55;
  const endX = midX + Math.sin(b) * length * 0.5;
  const endY = midY - Math.cos(b) * length * 0.5;
  return `M${x.toFixed(1)} ${y.toFixed(1)}Q${midX.toFixed(1)} ${midY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`;
}

/** Plassering og vinkel for hver egne vippe langs øyelokket. */
const roots = Array.from({ length: NATURAL_LASHES }, (_, i) => {
  const t = i / (NATURAL_LASHES - 1);
  return { x: 35 + t * 280, y: 140 - Math.sin(t * Math.PI) * 30, angle: -34 + t * 68 };
});

const naturalPath = roots.map(({ x, y, angle }) => strand(x, y, angle, 62, angle * 0.6)).join("");

export default function LashDiagram({ style }: { style: LashStyle }) {
  const { t } = useI18n();
  const extensionPath = roots
    .map(({ x, y, angle }, i) => {
      const count = style.fans[i % style.fans.length];
      const spread = Math.min(34, 5 * count);
      return Array.from({ length: count }, (_, k) => {
        const offset = count === 1 ? 0 : (k / (count - 1) - 0.5) * spread;
        return strand(x, y, angle + offset, 90, angle * 0.6);
      }).join("");
    })
    .join("");

  return (
    <svg
      viewBox="-52 0 454 170"
      className="w-full"
      fill="none"
      strokeLinecap="round"
      role="img"
      aria-label={t.styles.drawing(t.styles[style.key].name)}
    >
      <path d={extensionPath} className="stroke-rose" strokeWidth={style.strokeWidth} />
      <path d={naturalPath} className="stroke-ivory" strokeWidth={2.4} />
      <path d="M18 150Q175 72 332 150" className="stroke-ivory" strokeWidth={2.5} />
    </svg>
  );
}
