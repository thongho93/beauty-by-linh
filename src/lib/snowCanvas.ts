// Rolig snøfall på et lerret over hele siden. Tregt, lite og uten blinking: små, myke flak
// som svaier sakte nedover. Lerretet tar ikke imot klikk og er skjult for skjermlesere.

type Flake = {
  x: number;
  y: number;
  r: number;
  speed: number;
  sway: number;
  phase: number;
  speedX: number;
  alpha: number;
};

const rand = (min: number, max: number) => min + Math.random() * (max - min);

function makeFlakes(width: number, height: number): Flake[] {
  // Få flak på mobil, litt flere på store skjermer.
  const count = Math.round(Math.min(90, Math.max(28, width / 14)));
  return Array.from({ length: count }, () => {
    const r = rand(1.1, 3.2);
    return {
      x: rand(0, width),
      y: rand(0, height),
      r,
      // Større flak faller litt fortere, som en liten dybdefølelse.
      speed: 14 + r * 8 + rand(0, 8),
      sway: rand(8, 26),
      phase: rand(0, Math.PI * 2),
      speedX: rand(0.25, 0.6),
      alpha: rand(0.4, 0.85),
    };
  });
}

/** Starter snøfallet og gir tilbake en funksjon som stopper det og fjerner lerretet. */
export function startSnow() {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText =
    "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:40;opacity:0;transition:opacity 2s ease";
  document.body.append(canvas);

  const context = canvas.getContext("2d");
  if (!context) {
    canvas.remove();
    return () => {};
  }

  let width = 0;
  let height = 0;
  let flakes: Flake[] = [];

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    flakes = makeFlakes(width, height);
  };
  resize();

  let frame = 0;
  let last = performance.now();
  let time = 0;

  const draw = (now: number) => {
    // Begrenser steget, så snøen ikke hopper etter at fanen har vært skjult.
    const delta = Math.min((now - last) / 1000, 0.05);
    last = now;
    time += delta;
    context.clearRect(0, 0, width, height);

    for (const flake of flakes) {
      flake.y += flake.speed * delta;
      if (flake.y - flake.r > height) {
        flake.y = -flake.r;
        flake.x = rand(0, width);
      }
      const x = flake.x + Math.sin(time * flake.speedX + flake.phase) * flake.sway;

      // En svak, mørk kant gjør flakene synlige også mot lyse bakgrunner.
      context.beginPath();
      context.arc(x, flake.y, flake.r + 1.2, 0, Math.PI * 2);
      context.fillStyle = `rgba(60, 30, 30, ${flake.alpha * 0.12})`;
      context.fill();
      context.beginPath();
      context.arc(x, flake.y, flake.r, 0, Math.PI * 2);
      context.fillStyle = `rgba(255, 255, 255, ${flake.alpha})`;
      context.fill();
    }
    frame = requestAnimationFrame(draw);
  };

  frame = requestAnimationFrame(draw);
  requestAnimationFrame(() => (canvas.style.opacity = "1"));

  let resizeTimer = 0;
  const onResize = () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(resize, 200);
  };
  window.addEventListener("resize", onResize);

  return () => {
    cancelAnimationFrame(frame);
    window.clearTimeout(resizeTimer);
    window.removeEventListener("resize", onResize);
    canvas.remove();
  };
}
