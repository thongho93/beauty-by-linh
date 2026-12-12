// Lager bildestørrelsene til galleriet fra originalene i media/galleri/. Kjøres før bygg og dev.
// Originalene publiseres ikke, og det som publiseres har ingen metadata (som GPS-posisjon).
import { createHash } from "node:crypto";
import { access, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { basename, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const project = fileURLToPath(new URL("..", import.meta.url));
const outputDir = join(project, "public/galleri-ferdig");
const manifest = join(project, "src/data/gallery.generated.json");

/** Største bilde som publiseres, og bredden på den lille utgaven. */
const full = { width: 1300, height: 1625 };
const smallWidth = 640;
const thumbSize = 160;
/** Utsnitt med bare øyne og vipper er brede og lave, så kravet gjelder lengste side og en minstehøyde. */
const minimumLongSide = 600;
const minimumShortSide = 200;
const webp = { quality: 82 };

/** Feil vi selv har oppdaget. Andre feil kommer fra bildebiblioteket og betyr en ødelagt fil. */
class ImageProblem extends Error {}

const slug = (name) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "bilde";

const exists = (path) =>
  access(path).then(
    () => true,
    () => false,
  );

/** Miniatyren er beskåret for hånd hvis den finnes, ellers velges utsnittet der øyet trolig er. */
async function thumbnail(name, source, target) {
  const handmade = join(project, "media/miniatyrer", `${name}.webp`);
  if (await exists(handmade)) return writeFile(target, await readFile(handmade));
  await sharp(source)
    .rotate()
    .resize(thumbSize, thumbSize, { fit: "cover", position: sharp.strategy.attention })
    .webp(webp)
    .toFile(target);
}

async function prepare({ bilde, video }) {
  const name = basename(bilde, extname(bilde));
  const source = await readFile(join(project, bilde));
  const id = `${slug(name)}-${createHash("sha1").update(source).digest("hex").slice(0, 8)}`;
  const src = `/galleri-ferdig/${id}`;
  const thumb = `${src}-t.webp`;

  // Videoer har ferdige filer. Bare miniatyren lages her.
  if (video) {
    const poster = join(project, "public/video", `${video}.webp`);
    const { width, height } = await sharp(poster).metadata();
    await thumbnail(name, source, join(outputDir, `${id}-t.webp`));
    return { src: `/video/${video}`, width, height, thumb };
  }

  const meta = await sharp(source).metadata();
  const { width, height } = meta.autoOrient;
  if (Math.max(width, height) < minimumLongSide || Math.min(width, height) < minimumShortSide) {
    throw new ImageProblem(
      `bildet er for lite (${width} × ${height}). Bruk minst ${minimumLongSide} piksler på lengste side og ${minimumShortSide} på korteste.`,
    );
  }

  // En ferdig webp uten metadata kopieres uendret, så den ikke komprimeres en gang til.
  const ready =
    meta.format === "webp" &&
    width <= full.width &&
    height <= full.height &&
    !meta.exif &&
    !meta.xmp;
  const large = ready
    ? { data: source, info: { width, height } }
    : await sharp(source)
        .rotate()
        .resize({ ...full, fit: "inside", withoutEnlargement: true })
        .webp(webp)
        .toBuffer({ resolveWithObject: true });

  await writeFile(join(outputDir, `${id}.webp`), large.data);
  await sharp(large.data)
    .resize({ width: smallWidth, withoutEnlargement: true })
    .webp(webp)
    .toFile(join(outputDir, `${id}-640.webp`));
  await thumbnail(name, source, join(outputDir, `${id}-t.webp`));

  return { src, width: large.info.width, height: large.info.height, thumb };
}

const { bilder } = JSON.parse(await readFile(join(project, "content/galleri.json"), "utf8"));
await rm(outputDir, { recursive: true, force: true });
await mkdir(outputDir, { recursive: true });

const images = {};
const errors = [];
for (const [index, item] of bilder.entries()) {
  try {
    images[item.bilde] = await prepare(item);
  } catch (error) {
    const reason =
      error instanceof ImageProblem
        ? error.message
        : `filen kan ikke leses som et bilde (${error.message})`;
    errors.push(`galleri.json → bilde ${index + 1} (${basename(item.bilde)}): ${reason}`);
  }
}

if (errors.length) {
  console.error(`\n${errors.length} bilder kunne ikke brukes, så siden ble ikke publisert:\n`);
  console.error(errors.map((error) => `  • ${error}`).join("\n"));
  console.error("\nFjern eller bytt bildene i skjemaet og lagre på nytt.\n");
  process.exit(1);
}

await writeFile(manifest, `${JSON.stringify(images, null, 2)}\n`);
console.log(`Galleriet er klart: ${bilder.length} bilder og videoer`);
