const gold = "#e9c877";
const rose = "#e3b3a0";
const ivory = "#f6ece7";

/** En rakett som har sprunget ut: annenhver stråle er lang og kort, med en gnist i enden. */
function Burst({ x, y, r, color }: { x: number; y: number; r: number; color: string }) {
  const rays = Array.from({ length: 14 }, (_, ray) => {
    const angle = (ray / 14) * Math.PI * 2;
    const length = ray % 2 ? r * 0.65 : r;
    const at = (distance: number) =>
      [x + distance * Math.cos(angle), y + distance * Math.sin(angle)].map((n) => n.toFixed(1));
    return { from: at(r * 0.3), to: at(length * 0.82), spark: at(length) };
  });

  return (
    <g stroke={color} fill={color}>
      <path
        d={rays.map(({ from, to }) => `M${from.join(" ")}L${to.join(" ")}`).join("")}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {rays.map(({ spark }, ray) => (
        <circle key={ray} cx={spark[0]} cy={spark[1]} r="1.1" stroke="none" />
      ))}
    </g>
  );
}

/** Små gnister mellom rakettene: x, y og radius. */
const sparks = [
  [8, 22, 1.2],
  [78, 6, 1],
  [96, 21, 1.6],
  [148, 25, 1],
  [163, 8, 1.4],
  [236, 24, 1.3],
  [252, 7, 1],
] as const;

/** Fyrverkeri og gnister i nyttårsbanneret. Bare pynt, og helt stille. */
export default function Fireworks() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <defs>
        <pattern id="nyttarspynt" x="50%" width="270" height="30" patternUnits="userSpaceOnUse">
          <Burst x={42} y={15} r={14} color={gold} />
          <Burst x={124} y={12} r={8} color={rose} />
          <Burst x={206} y={16} r={11} color={ivory} />
          {sparks.map(([x, y, r]) => (
            <circle key={x} cx={x} cy={y} r={r} fill={gold} opacity="0.75" />
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="30" fill="url(#nyttarspynt)" />
      {/* To større på sidene, der det er ledig plass på laptop. */}
      <svg x="9%" y="56" overflow="visible" className="max-[75rem]:hidden">
        <Burst x={0} y={0} r={22} color={gold} />
        <Burst x={46} y={10} r={10} color={ivory} />
      </svg>
      <svg x="88%" y="58" overflow="visible" className="max-[75rem]:hidden">
        <Burst x={0} y={0} r={19} color={rose} />
        <Burst x={-44} y={6} r={9} color={gold} />
      </svg>
    </svg>
  );
}
