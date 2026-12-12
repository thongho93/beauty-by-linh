/** Bredden på én bue. To buer gjentas, med gull og rød julekule annenhver gang. */
const span = 150;

/** Kvistene langs én bue: korte streker på skrå ut fra grenen, i to grønnfarger. */
const needles = ["", ""];
for (let step = 0; step <= 26; step++) {
  const t = step / 26;
  const x = span * t;
  const y = 3 * (1 - t) ** 2 + 42 * (1 - t) * t + 3 * t ** 2;
  const along = Math.atan2(36 - 72 * t, span);
  for (const side of [-0.8, 0.8]) {
    const dx = 7 * Math.cos(along + side);
    const dy = 7 * Math.sin(along + side);
    needles[step % 2] += `M${x.toFixed(1)} ${y.toFixed(1)}l${dx.toFixed(1)} ${dy.toFixed(1)}`;
  }
}

/** Granbar med julekuler og bær øverst i julebanneret. Bare pynt, og helt stille. */
export default function Garland() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute inset-x-0 top-0 h-[30px] w-full"
    >
      <defs>
        {/* x="50%" gjør at pynten er midtstilt uansett bredde. */}
        <pattern id="julepynt" x="50%" width={span * 2} height="30" patternUnits="userSpaceOnUse">
          {/* Buene utenfor flisen er med, så kvistene ikke kuttes i skjøtene. */}
          {[-1, 0, 1, 2].map((bow) => (
            <g key={bow} transform={`translate(${bow * span} 0)`} strokeLinecap="round">
              <path d={needles[0]} stroke="#3f6e4d" strokeWidth="1.6" />
              <path d={needles[1]} stroke="#6f9f72" strokeWidth="1.3" />
              <path d={`M75 12v5`} stroke="#e9c877" strokeWidth="1" />
              <rect x="72.8" y="15.5" width="4.4" height="3" rx="0.8" fill="#e9c877" />
              <circle cx="75" cy="23" r="5.8" fill={bow % 2 === 0 ? "#e9c877" : "#c8404f"} />
              <circle cx="72.8" cy="21" r="1.7" fill="#fff" opacity="0.6" />
              <g fill="#d8505c">
                <circle cx="-3" cy="6" r="3" />
                <circle cx="3.5" cy="5" r="3" />
                <circle cx="0.5" cy="10" r="3" />
              </g>
            </g>
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#julepynt)" />
    </svg>
  );
}
