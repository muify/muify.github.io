#!/usr/bin/env node
/* Builds the Muify site: static HTML/CSS/JS, no runtime, no dependencies.
 * Output:
 *   out/local   preview + lint target (en/ and fa/)
 *   out/pages   GitHub Pages bundle, English at the root (muify.github.io)
 *   out/server  Persian at the root with English under /en/ (muify.<server>.nip.io) */
import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import en from "../src/content/en.mjs";
import fa from "../src/content/fa.mjs";
import { SITE } from "../src/content/shared.mjs";
import { renderPage } from "../src/templates/page.mjs";
import { renderAccountPage } from "../src/account/page.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "out");
const src = path.join(root, "src");
const STATIC = ["assets", "styles", "scripts"];

const html = {
  en: renderPage(en, {
    canonical: SITE.en.url,
    base: "../",
    altLang: "fa",
    alt: { href: SITE.fa.url, label: en.otherLang.label, lang: "fa" },
  }),
  fa: renderPage(fa, {
    canonical: SITE.fa.url,
    base: "../",
    altLang: "en",
    alt: { href: SITE.en.url, label: fa.otherLang.label, lang: "en" },
  }),
  enPage: renderPage(en, {
    canonical: SITE.en.url,
    base: "",
    altLang: "fa",
    alt: { href: SITE.fa.url, label: en.otherLang.label, lang: "fa" },
  }),
  faServer: renderPage(fa, {
    canonical: SITE.fa.url,
    base: "",
    altLang: "en",
    alt: { href: SITE.en.url, label: fa.otherLang.label, lang: "en" },
  }),
  enServer: renderPage(en, {
    canonical: SITE.en.url,
    base: "../",
    altLang: "fa",
    alt: { href: "../", label: en.otherLang.label, lang: "fa" },
  }),
};

const accountHtml = renderAccountPage();
const robots = (sitemapUrl) => `User-agent: *\nAllow: /\nSitemap: ${sitemapUrl}\n`;

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${SITE.en.url}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE.en.url}"/>
    <xhtml:link rel="alternate" hreflang="fa" href="${SITE.fa.url}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE.en.url}"/>
  </url>
  <url>
    <loc>${SITE.fa.url}</loc>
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
  <title>Not found: Muify</title>
  <link rel="icon" href="/assets/brand/favicon-32.png" sizes="32x32" type="image/png">
  <link rel="stylesheet" href="/styles/site.css">
</head>
<body>
  <main class="section theme-light">
    <div class="container">
      <h1 class="section-title">This page is not here.</h1>
      <p class="lead">Muify lives on the home page: an open-source player for Android and Linux.</p>
      <p><a class="btn btn--primary" href="/">Go to the home page</a></p>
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

async function build() {
  await rm(out, { recursive: true, force: true });
  await mkdir(out, { recursive: true });

  /* local preview + lint target */
  const local = path.join(out, "local");
  await copyStatic(local);
  await mkdir(path.join(local, "en"), { recursive: true });
  await mkdir(path.join(local, "fa"), { recursive: true });
  await writeFile(path.join(local, "en", "index.html"), html.en);
  await writeFile(path.join(local, "fa", "index.html"), html.fa);
  await mkdir(path.join(local, "account"), { recursive: true });
  await writeFile(path.join(local, "account", "index.html"), accountHtml);
  await writeFile(
    path.join(local, "index.html"),
    '<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=/fa/"><title>Muify</title></head><body><a href="/fa/">مویفای</a></body></html>\n'
  );

  /* GitHub Pages: English at muify.github.io */
  const pages = path.join(out, "pages");
  await copyStatic(pages);
  await writeFile(path.join(pages, "index.html"), html.enPage);
  await writeFile(path.join(pages, "404.html"), notFound);
  await writeFile(path.join(pages, ".nojekyll"), "");
  await writeFile(path.join(pages, "robots.txt"), robots("https://muify.github.io/sitemap.xml"));
  await writeFile(path.join(pages, "sitemap.xml"), sitemap);

  /* Server: Persian at the root, English at /en/ */
  const server = path.join(out, "server");
  await copyStatic(server);
  await writeFile(path.join(server, "index.html"), html.faServer);
  await mkdir(path.join(server, "en"), { recursive: true });
  await writeFile(path.join(server, "en", "index.html"), html.enServer);
  await mkdir(path.join(server, "account"), { recursive: true });
  await writeFile(path.join(server, "account", "index.html"), accountHtml);
  await writeFile(path.join(server, "404.html"), notFound);
  await writeFile(path.join(server, "robots.txt"), robots(`${SITE.fa.url}sitemap.xml`));
  await writeFile(path.join(server, "sitemap.xml"), sitemap);

  console.log("built out/local, out/pages, out/server");
}

await build();

if (!existsSync(path.join(out, "pages", "index.html"))) process.exit(1);
