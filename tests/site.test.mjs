import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "out");
const read = (p) => readFileSync(path.join(out, p), "utf8");

test("build produces local, pages and server bundles", () => {
  execFileSync("node", [path.join(root, "scripts/build.mjs")], { stdio: "pipe" });
  for (const p of ["local/en/index.html", "local/fa/index.html", "local/account/index.html", "pages/index.html", "pages/.nojekyll", "pages/404.html", "server/index.html", "server/en/index.html", "server/account/index.html"]) {
    assert.ok(existsSync(path.join(out, p)), `missing ${p}`);
  }
});

test("english build is open-source only (no Cloud Archive, no account page)", () => {
  const en = read("pages/index.html");
  assert.match(en, /<html lang="en" dir="ltr">/);
  assert.match(en, /<title>Muify: open-source music player for Android and Linux<\/title>/);
  assert.match(en, /rel="canonical" href="https:\/\/muify\.github\.io\/"/);
  assert.match(en, /Your music, yours\./);
  assert.match(en, /@muifysupport/);
  assert.match(en, /t\.me\/muifysupport/);
  assert.match(en, /github\.com\/muify\/android\/releases/);
  assert.doesNotMatch(en, /Cloud Archive/i);
  assert.doesNotMatch(en, /\/account\//);
  assert.doesNotMatch(read("pages/404.html"), /\/account\//);
});

test("persian build uses μ, the cloud section, login link and pricing panel", () => {
  const fa = read("server/index.html");
  assert.match(fa, /<html lang="fa" dir="rtl">/);
  assert.match(fa, /<title>μ:/);
  assert.match(fa, /موسیقی‌ات، مال خودت\./);
  assert.match(fa, /آرشیو ابری μ/);
  assert.match(fa, /id="cloud"/);
  assert.match(fa, /href="\/account\/"/);
  assert.match(fa, /@muifysupport/);
  assert.match(fa, /muify\.45-135-242-168\.nip\.io\/downloads\/install\.sh/);
  assert.match(fa, /id="i-mu"/);
  assert.doesNotMatch(fa, /مویفای|میو/);
  assert.match(fa, /۳۰۰٬۰۰۰/);
  assert.match(fa, /۸۱۰٬۰۰۰/);
  assert.match(fa, /class="cloud-pricing/);
});

test("web player embeds exactly the seven bundled starter tracks", () => {
  const fa = read("server/index.html");
  const match = /<script type="application\/json" id="wp-data">([\s\S]*?)<\/script>/.exec(fa);
  assert.ok(match, "wp-data payload missing");
  const data = JSON.parse(match[1]);
  assert.equal(data.tracks.length, 7);
  assert.equal(data.playlists.length, 5);
  assert.equal(data.liked.length, 3);
  for (const track of data.tracks) {
    const asset = path.join(out, "server", track.src.replace(/^\//, ""));
    assert.ok(existsSync(asset), `missing audio ${track.src}`);
  }
});

test("all local asset references in the english page resolve", () => {
  const en = read("pages/index.html");
  const refs = [...en.matchAll(/(?:src|href)="(\/(?:assets|styles|scripts)[^"]*)"/g)].map((m) => m[1]);
  assert.ok(refs.length > 10);
  for (const ref of refs) {
    assert.ok(existsSync(path.join(out, "pages", ref.replace(/^\//, ""))), `missing ${ref}`);
  }
  assert.ok(!/fonts\.googleapis|fonts\.gstatic|cdn\./.test(en), "page must not depend on external CDNs");
});

test("account page is bilingual and talks to the same-origin auth API", () => {
  const html = read("server/account/index.html");
  assert.match(html, /id="auth-form"/);
  assert.match(html, /id="google-btn"/);
  assert.match(html, /data-i18n="captchaLabel"/);
  assert.match(html, /data-i18n="deviceApprove"/);
  assert.match(html, /src="\/scripts\/account\.js"/);
  const js = read("server/scripts/account.js");
  for (const endpoint of ["/v1/auth/captcha", "/v1/auth/register", "/v1/auth/login", "/v1/auth/logout", "/v1/auth/me", "/v1/auth/device/approve", "/v1/auth/sessions/revoke-all", "/v1/auth/google/start"]) {
    assert.ok(js.includes(endpoint), `account.js missing ${endpoint}`);
  }
  assert.ok(!/localStorage\.setItem\(["'](?:token|session)/.test(js), "tokens must not be stored in localStorage");
});

test("styles carry the Hallmark stamp and design tokens", () => {
  const css = read("local/styles/site.css");
  assert.ok(css.startsWith("/* Hallmark ·"), "site.css must start with the Hallmark stamp");
  const tokens = read("local/styles/tokens.css");
  assert.ok(tokens.includes("@font-face"));
  assert.ok(!/FILL ME/.test(tokens));
  assert.ok(existsSync(path.join(out, "local/styles/account.css")));
});

test("server bundle ships precompression-friendly text, pages ships no server-only routes", () => {
  assert.ok(!existsSync(path.join(out, "pages/account")), "GitHub Pages must not ship /account/");
  assert.ok(!existsSync(path.join(out, "pages/downloads")), "GitHub Pages links go to GitHub releases");
  const sitemap = read("pages/sitemap.xml");
  assert.match(sitemap, /https:\/\/muify\.github\.io\//);
  assert.match(sitemap, /https:\/\/muify\.45-135-242-168\.nip\.io\//);
});
