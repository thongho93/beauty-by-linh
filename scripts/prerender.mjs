// Skriver ferdig HTML for hver side på hvert språk, pluss 404-sider, sitemap.xml og robots.txt.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const { render, renderHead, allPages, alternates, canonicalUrl, siteUrl } =
  await import("../dist-ssr/entry-server.js");

const template = await readFile("dist/index.html", "utf8");
const seoBlock = /<!--seo-->[\s\S]*<!--\/seo-->/;
const emptyRoot = '<div id="root"></div>';
const htmlTag = '<html lang="nb">';
const manifest = 'href="/app.webmanifest"';

if (
  !seoBlock.test(template) ||
  !template.includes(emptyRoot) ||
  !template.includes(htmlTag) ||
  !template.includes(manifest)
) {
  throw new Error(
    'index.html mangler <!--seo-->, en tom #root, <html lang="nb"> eller lenken til app.webmanifest.',
  );
}

const pages = allPages();

for (const page of pages) {
  let body = render(page.path);

  // React legger forhåndslasting av bilder først i utdataene. Den hører hjemme i <head>.
  const preloads = body.match(/^(<link rel="preload"[^>]*\/>)+/)?.[0] ?? "";
  body = body.slice(preloads.length);

  const html = template
    .replace(htmlTag, () => `<html lang="${page.lang}">`)
    // Fra en engelsk side skal ikonet på hjemskjermen åpne den engelske forsiden.
    .replace(manifest, () => (page.lang === "en" ? 'href="/app-en.webmanifest"' : manifest))
    .replace(seoBlock, () => renderHead(page) + preloads)
    .replace(emptyRoot, () => `<div id="root" data-page="${page.path}">${body}</div>`);

  const file = `dist/${page.path === "/" ? "index" : page.path.replace(/^\//, "")}.html`;
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}

const indexed = pages.filter((page) => page.page);
const urls = indexed
  .map((page) => {
    const links = alternates(page.page)
      .map(
        ({ hreflang, href }) =>
          `\n    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}" />`,
      )
      .join("");
    return `  <url>\n    <loc>${canonicalUrl(page)}</loc>${links}\n  </url>`;
  })
  .join("\n");

await writeFile(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`,
);
await writeFile("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
await rm("dist-ssr", { recursive: true, force: true });

console.log(
  `Forhåndsrendret ${indexed.length} sider og ${pages.length - indexed.length} 404-sider`,
);
