// Rolig snøfall på et lerret over hele siden. Tregt, lite og uten blinking: noen få iskrystaller
// som snurrer sakte, og mange små myke flak bak dem. Lerretet tar ikke imot klikk og er skjult
// for skjermlesere.

type Flake = {
  x: number;
  y: number;
  /** Diameter i piksler. */
  size: number;
  /** Hvilken krystall som tegnes, eller null for en liten myk prikk. */
  crystal: number | null;
  speed: number;
  sway: number;
  phase: number;
  swaySpeed: number;
  angle: number;
  spin: number;
  alpha: number;
};

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const spriteSize = 64;
const crystalCount = 3;

/** Tegner seks armer fra midten. Hver variant har sin egen form på armene. */
function drawCrystal(context: CanvasRenderingContext2D, variant: number) {
  const radius = spriteSize / 2 - 3;
  const arm = (length: number) => {
    context.moveTo(0, 0);
    context.lineTo(length, 0);
  };
  context.beginPath();
  for (let index = 0; index < 6; index++) {
    context.save();
    context.rotate((index * Math.PI) / 3);
    arm(radius);
    if (variant === 0) {
      // Greiner som på en ekte krystall.
      for (const [at, length] of [
        [0.45, 0.32],
        [0.7, 0.22],
      ] as const) {
        for (const side of [-1, 1]) {
          context.moveTo(radius * at, 0);
          context.lineTo(radius * (at + length * 0.5), side * radius * length * 0.87);
        }
      }
    } else if (variant === 1) {
      // Rette armer med små V-er ytterst.
      for (const side of [-1, 1]) {
        context.moveTo(radius * 0.72, 0);
        context.lineTo(radius * 0.92, side * radius * 0.16);
      }
    } else {
      // Korte armer med en sekskant rundt midten.
      context.moveTo(radius * 0.38, 0);
      context.lineTo(radius * 0.38 * Math.cos(Math.PI / 3), radius * 0.38 * Math.sin(Math.PI / 3));
    }
    context.restore();
  }
  context.stroke();
}

/** Lager hver krystall én gang som et lite bilde, som så tegnes igjen og igjen. */
function makeSprites(ratio: number) {
  return Array.from({ length: crystalCount }, (_, variant) => {
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = Math.round(spriteSize * ratio);
    const context = sprite.getContext("2d")!;
    context.scale(ratio, ratio);
    context.translate(spriteSize / 2, spriteSize / 2);
    context.lineCap = "round";
    context.lineJoin = "round";
    // En svak, mørk kant gjør krystallene synlige også mot lyse bakgrunner.
    context.strokeStyle = "rgba(60, 30, 30, 0.22)";
    context.lineWidth = 4.6;
    drawCrystal(context, variant);
    context.strokeStyle = "rgb(255, 255, 255)";
    context.lineWidth = 2.4;
    drawCrystal(context, variant);
    return sprite;
  });
}

function makeFlakes(width: number, height: number): Flake[] {
  // Få flak på mobil, litt flere på store skjermer.
  const count = Math.round(Math.min(80, Math.max(26, width / 16)));
  return Array.from({ length: count }, (_, index) => {
    const isCrystal = index % 3 === 0;
    const size = isCrystal ? rand(10, 22) : rand(2.2, 5);
    return {
      x: rand(0, width),
      y: rand(0, height),
      size,
      crystal: isCrystal ? Math.floor(rand(0, crystalCount)) : null,
      speed: isCrystal ? 14 + size * 0.9 + rand(0, 6) : 14 + size * 5 + rand(0, 8),
      sway: rand(8, 26),
      phase: rand(0, Math.PI * 2),
      swaySpeed: rand(0.25, 0.6),
      angle: rand(0, Math.PI * 2),
      // Så sakte at det bare ser ut som om krystallene driver.
      spin: rand(-0.35, 0.35),
      alpha: isCrystal ? rand(0.65, 0.95) : rand(0.4, 0.8),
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

  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const sprites = makeSprites(ratio);
  let width = 0;
  let height = 0;
  let flakes: Flake[] = [];

  const resize = () => {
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
      flake.angle += flake.spin * delta;
      if (flake.y - flake.size > height) {
        flake.y = -flake.size;
        flake.x = rand(0, width);
      }
      const x = flake.x + Math.sin(time * flake.swaySpeed + flake.phase) * flake.sway;
      context.globalAlpha = flake.alpha;

      if (flake.crystal === null) {
        const radius = flake.size / 2;
        context.beginPath();
        context.arc(x, flake.y, radius + 1, 0, Math.PI * 2);
        context.fillStyle = "rgba(60, 30, 30, 0.12)";
        context.fill();
        context.beginPath();
        context.arc(x, flake.y, radius, 0, Math.PI * 2);
        context.fillStyle = "rgb(255, 255, 255)";
        context.fill();
      } else {
        context.save();
        context.translate(x, flake.y);
        context.rotate(flake.angle);
        context.drawImage(
          sprites[flake.crystal],
          -flake.size / 2,
          -flake.size / 2,
          flake.size,
          flake.size,
        );
        context.restore();
      }
    }
    context.globalAlpha = 1;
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
