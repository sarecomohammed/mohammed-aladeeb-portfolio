/**
 * After `vite build`: inject absolute origin into HTML, write sitemap.xml and robots.txt.
 * Set VITE_SITE_URL (no trailing slash), e.g. VITE_SITE_URL=https://mohammed-aladeeb-portfolio.pages.dev npm run build
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const dist = path.join(root, "dist");

function walkHtml(dir, files = []) {
  if (!fs.existsSync(dir)) return files;
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const st = fs.statSync(full);
    if (st.isDirectory()) walkHtml(full, files);
    else if (name.endsWith(".html")) files.push(full);
  }
  return files;
}

const originRaw =
  process.env.VITE_SITE_URL?.trim() ||
  process.env.SITE_URL?.trim() ||
  "https://mohammed-aladeeb-portfolio.pages.dev";
const origin = originRaw.replace(/\/+$/, "");

function injectSiteUrl(html) {
  return html.replaceAll("__SITE_URL__", origin);
}

const htmlFiles = walkHtml(dist);
for (const file of htmlFiles) {
  const src = fs.readFileSync(file, "utf8");
  fs.writeFileSync(file, injectSiteUrl(src), "utf8");
}

const enLoc = `${origin}/`;
const arLoc = `${origin}/ar/`;
const whoIsEnLoc = `${origin}/who-is-mohammed-al-adeeb/`;
const whoIsArLoc = `${origin}/ar/who-is-mohammed-al-adeeb/`;

function alternateBlock(enHref, arHref, xDefault = enHref) {
  return `
    <xhtml:link rel="alternate" hreflang="en" href="${enHref}" />
    <xhtml:link rel="alternate" hreflang="ar" href="${arHref}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${xDefault}" />`;
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${enLoc}</loc>${alternateBlock(enLoc, arLoc)}
  </url>
  <url>
    <loc>${arLoc}</loc>${alternateBlock(enLoc, arLoc)}
  </url>
  <url>
    <loc>${whoIsEnLoc}</loc>${alternateBlock(whoIsEnLoc, whoIsArLoc)}
  </url>
  <url>
    <loc>${whoIsArLoc}</loc>${alternateBlock(whoIsEnLoc, whoIsArLoc)}
  </url>
</urlset>
`;

fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap.trim() + "\n", "utf8");

const robots = `User-agent: *
Allow: /

Sitemap: ${origin}/sitemap.xml
`;

fs.writeFileSync(path.join(dist, "robots.txt"), robots, "utf8");

console.log(`postbuild-seo: SITE_URL=${origin}, updated ${htmlFiles.length} HTML file(s), wrote sitemap.xml and robots.txt`);
