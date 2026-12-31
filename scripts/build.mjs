#!/usr/bin/env node
/* Builds the English Muify site: static HTML/CSS/JS, no runtime, no dependencies.
 * Open-source apps only: no Cloud Archive, no account page, no embedded player.
 * Output:
 *   out/local   preview bundle
 *   out/pages   GitHub Pages bundle for muify/muify.github.io (English at the root) */
import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import en from "../src/content/en.mjs";
import { SITE } from "../src/content/shared.mjs";
import { renderPage } from "../src/templates/page.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "out");
const src = path.join(root, "src");
const STATIC = ["assets", "styles", "scripts"];
const PLAYER_HREF = "/webplayer/";

const html = renderPage(en, {
  canonical: SITE.en.url,
  base: "",
  playerHref: PLAYER_HREF,
  altLang: "fa",
  alt: { href: SITE.fa.url, label: en.otherLang.label, lang: "fa" },
});

const robots = `User-agent: *\nAllow: /\nSitemap: ${SITE.en.url}sitemap.xml\n`;

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${SITE.en.url}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE.en.url}"/>
    <xhtml:link rel="alternate" hreflang="fa" href="${SITE.fa.url}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE.en.url}"/>
  </url>
</urlset>
`;

const notFound = `<!doctype html>
<html lang="en" dir="ltr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>Not found — Muify</title>
  <link rel="icon" href="/assets/brand/favicon-32.png" sizes="32x32" type="image/png">
  <link rel="stylesheet" href="/styles/site.css">
</head>
<body>
  <main class="section" style="min-height:100dvh;display:grid;place-items:center;text-align:center;">
    <div class="container" style="display:flex;flex-direction:column;align-items:center;gap:20px;">
      <p class="hero__badge">404</p>
      <h1 class="section-title">This track isn&rsquo;t in the queue.</h1>
      <p class="lead">Head back home to explore Muify for Android and Linux.</p>
      <p><a class="btn btn--primary btn--lg btn--shine" href="/">Back to home</a></p>
    </div>
  </main>
</body>
</html>
`;

async function copyStatic(dest) {
  for (const dir of STATIC) {
    await cp(path.join(src, dir), path.join(dest, dir), { recursive: true });
  }
}

async function writeSite(dest) {
  await mkdir(dest, { recursive: true });
  await copyStatic(dest);
  await writeFile(path.join(dest, "index.html"), html);
  await writeFile(path.join(dest, "404.html"), notFound);
  await writeFile(path.join(dest, "robots.txt"), robots);
  await writeFile(path.join(dest, "sitemap.xml"), sitemap);
}

async function build() {
  await rm(out, { recursive: true, force: true });
  await mkdir(out, { recursive: true });

  /* Local preview */
  await writeSite(path.join(out, "local"));

  /* GitHub Pages: English at muify.github.io */
  const pages = path.join(out, "pages");
  await writeSite(pages);
  await writeFile(path.join(pages, ".nojekyll"), "");

  console.log("built out/local, out/pages");
}

await build();

if (!existsSync(path.join(out, "pages", "index.html"))) process.exit(1);
