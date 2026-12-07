// Skriver ferdig HTML for hver side, pluss 404.html, sitemap.xml og robots.txt.
import { readFile, rm, writeFile } from "node:fs/promises";

const { render, renderHead, pages, notFoundPage, siteUrl } =
  await import("../dist-ssr/entry-server.js");

const template = await readFile("dist/index.html", "utf8");
const seoBlock = /<!--seo-->[\s\S]*<!--\/seo-->/;
const emptyRoot = '<div id="root"></div>';

if (!seoBlock.test(template) || !template.includes(emptyRoot)) {
  throw new Error("index.html mangler <!--seo--> eller en tom #root.");
}

for (const page of [...Object.values(pages), notFoundPage]) {
  const isNotFound = page === notFoundPage;
  let body = render(isNotFound ? "/404" : page.path);

  // React legger forhåndslasting av bilder først i utdataene. Den hører hjemme i <head>.
  const preloads = body.match(/^(<link rel="preload"[^>]*\/>)+/)?.[0] ?? "";
  body = body.slice(preloads.length);

  const html = template
    .replace(seoBlock, () => renderHead(page) + preloads)
    .replace(emptyRoot, () => `<div id="root" data-page="${page.path}">${body}</div>`);

  const file = isNotFound ? "404" : page.path === "/" ? "index" : page.path.slice(1);
  await writeFile(`dist/${file}.html`, html);
}

const urls = Object.values(pages)
  .map((page) => `  <url><loc>${siteUrl}${page.path}</loc></url>`)
  .join("\n");

await writeFile(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
await writeFile("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
await rm("dist-ssr", { recursive: true, force: true });

console.log(`Forhåndsrendret ${Object.keys(pages).length} sider og 404.html`);
