import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "out");
const read = (p) => readFileSync(path.join(out, p), "utf8");

let built = false;
function build() {
  if (built) return;
  execFileSync("node", [path.join(root, "scripts/build.mjs")], { stdio: "pipe" });
  built = true;
}

test("build produces local and pages bundles", () => {
  build();
  for (const p of [
    "local/index.html", "local/404.html", "local/robots.txt", "local/sitemap.xml",
    "pages/index.html", "pages/.nojekyll", "pages/404.html", "pages/robots.txt", "pages/sitemap.xml",
    "pages/styles/site.css", "pages/scripts/site.js",
  ]) {
    assert.ok(existsSync(path.join(out, p)), `missing ${p}`);
  }
  assert.ok(!existsSync(path.join(out, "server")), "English site does not ship a server bundle");
});

test("english build is open-source only (no Cloud Archive, no account page, no embedded player)", () => {
  build();
  const en = read("pages/index.html");
  assert.match(en, /<html lang="en" dir="ltr">/);
  assert.match(en, /<title>Muify — Feel every note\. Own every track\.<\/title>/);
  assert.match(en, /rel="canonical" href="https:\/\/muify\.github\.io\/"/);
  assert.match(en, /Feel every note\./);
  assert.match(en, /Own every track\./);
  assert.match(en, /@muifysupport/);
  assert.match(en, /t\.me\/muifysupport/);
  assert.match(en, /github\.com\/muify\/android\/releases/);
  assert.doesNotMatch(en, /Cloud Archive/i);
  assert.doesNotMatch(en, /\/account\//);
  assert.doesNotMatch(en, /اشتراک|آرشیو ابری/);
  assert.doesNotMatch(read("pages/404.html"), /\/account\//);
  assert.ok(!existsSync(path.join(out, "pages/account")), "GitHub Pages must not ship /account/");
  assert.ok(!existsSync(path.join(out, "pages/downloads")), "GitHub Pages links go to GitHub releases");
});

test("player links go to the standalone web player at /webplayer/", () => {
  build();
  for (const file of ["local/index.html", "pages/index.html"]) {
    const text = read(file);
    const hrefs = [...text.matchAll(/href="([^"]*)"/g)].map((m) => m[1]);
    assert.ok(hrefs.includes("/webplayer/"), `${file} must link to /webplayer/`);
    assert.ok(!hrefs.includes("#player"), `${file} must not keep #player anchors`);
    assert.ok(!text.includes('id="demo-player"'), `${file} must not embed the player`);
    assert.ok(!text.includes('id="wp-data"'), `${file} must not embed player data`);
    assert.ok(!text.includes("webplayer.css"), `${file} must not load player styles`);
    assert.ok(!text.includes('href="/player/"'), `${file} uses the project-site path /webplayer/`);
  }
});

test("all local asset references in the pages bundle resolve", () => {
  build();
  const page = read("pages/index.html");
  const refs = [...page.matchAll(/(?:src|href)="(\/(?:assets|styles|scripts)[^"]*)"/g)].map((m) => m[1]);
  assert.ok(refs.length > 8, "index.html references bundled assets");
  for (const ref of refs) {
    assert.ok(existsSync(path.join(out, "pages", ref.replace(/^\//, ""))), `missing ${ref}`);
  }
  assert.ok(!/fonts\.googleapis|fonts\.gstatic|cdn\./.test(page), "page must not depend on external CDNs");
  assert.ok(!existsSync(path.join(out, "pages/assets/audio")), "no audio in the landing-only repo");
  assert.ok(!existsSync(path.join(out, "pages/assets/covers")));
  assert.ok(!existsSync(path.join(out, "pages/styles/player.css")));
  assert.ok(!existsSync(path.join(out, "pages/styles/webplayer.css")));
});

test("language preference is stored when switching to the Persian site", () => {
  build();
  const js = read("pages/scripts/site.js");
  assert.ok(js.includes("muify-lang"));
  assert.ok(js.includes("localStorage.setItem"));
  assert.ok(!js.includes("wp-data"), "landing script carries no player code");
});

test("styles carry the Hallmark stamp and Figtree tokens only", () => {
  build();
  const css = read("pages/styles/site.css");
  assert.ok(css.startsWith("/* Hallmark ·"), "site.css must start with the Hallmark stamp");
  const tokens = read("pages/styles/tokens.css");
  assert.ok(tokens.includes("@font-face"));
  assert.ok(tokens.includes('"Figtree"'));
  assert.ok(!tokens.includes('"Vazirmatn"'));
  assert.ok(!/FILL ME/.test(tokens));
  assert.ok(existsSync(path.join(out, "pages/assets/fonts/figtree-latin-wght-normal.woff2")));
  assert.ok(existsSync(path.join(out, "pages/assets/fonts/OFL-Figtree.txt")));
});

test("sitemap describes the GitHub Pages origin", () => {
  build();
  const sitemap = read("pages/sitemap.xml");
  assert.match(sitemap, /https:\/\/muify\.github\.io\//);
  assert.match(read("pages/robots.txt"), /https:\/\/muify\.github\.io\/sitemap\.xml/);
});
