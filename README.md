# Muify website

Source for the Muify website, the browser player and the Cloud Archive account page.

- **English · open source only** → GitHub Pages at <https://muify.github.io/> (`out/pages`)
- **Persian (فارسی) · میو** → the Muify server at <https://muify.45-135-242-168.nip.io/> (`out/server`)
- **Account page** → <https://muify.45-135-242-168.nip.io/account/> (sign in / sign up / device link)

The same page is served on the raw server IP (`http://45.135.242.168/`) so no DNS or VPN is needed.

## What is in here

| Path | Purpose |
| --- | --- |
| `src/content/en.mjs`, `src/content/fa.mjs` | All copy in both languages (EN = open-source apps only; FA = میو + Cloud Archive) |
| `src/templates/page.mjs` | Landing page markup: hero, statement, files, organize, web player, Linux, download, cloud (FA), support |
| `src/styles/` | Hallmark-stamped CSS: brand tokens, base, site, web player, account page |
| `src/scripts/site.js` | Reveal, menu, copy button and the four-zone web player (only the seven bundled starter tracks) |
| `src/account/page.mjs`, `src/scripts/account.js` | Bilingual `/account/` page: email+password, Google button, captcha, device approval, usage |
| `src/assets/` | Self-hosted fonts (Figtree, Vazirmatn), the cursive μ brand icon, real app screenshots, covers, starter audio |
| `scripts/build.mjs` | Zero-dependency build → `out/local`, `out/pages`, `out/server` |
| `scripts/serve.mjs` | Preview server with Range support and an optional `API_PROXY` for `/v1/*` |
| `deploy/mirror/install.sh` | Linux installer served from the server mirror (`/downloads/install.sh`) |
| `tests/site.test.mjs` | Build invariants (languages, no Cloud Archive on EN, 7 tracks, assets, account API calls) |

## Build, test, preview

Requires Node 22+. There are no npm dependencies.

```bash
node scripts/build.mjs     # writes out/
node --test tests/site.test.mjs
node scripts/serve.mjs     # http://127.0.0.1:4173/en/ · /fa/ · /account/
```

Preview the account page against a live API through an SSH tunnel and the dev proxy:

```bash
ssh -N -L 8790:127.0.0.1:8787 ubuntu@45.135.242.168 &
API_PROXY=http://127.0.0.1:8790 node scripts/serve.mjs
```

## Deploy

**GitHub Pages (English, open-source only):** push the contents of `out/pages/` to the `gh-pages`
branch of `muify/muify.github.io` (no Actions workflow; Pages is served from that branch).

```bash
rsync -az --delete out/pages/ <pages-checkout>/
```

**Server (Persian + account page):** the static bundle lives in `/srv/muify-site`, served by the
existing Caddy reverse proxy on `muify.45-135-242-168.nip.io` (and `http://45.135.242.168`). API
paths (`/v1/*`, `/health`, `/admin*`, `/dashboard*`, `/docs`) keep proxying to the Cloud provider
on `127.0.0.1:8787`.

```bash
rsync -az --delete --exclude '/downloads/' out/server/ ubuntu@45.135.242.168:/srv/muify-site/
# precompress text files for Caddy's `file_server { precompressed gzip }`
```

`/downloads/` holds the mirrored release assets (Android APK, Linux AppImage/.deb + checksums)
and the mirror `install.sh`, so the Persian page works without GitHub or a VPN.

## Design notes

- Brand: the cursive **μ** mark on the Muify green tile; tokens live in `src/styles/tokens.css`
  (brand `#1ED760`, note-black, paper).
- The web player mirrors the Muify Linux app's four-zone shell and plays only the app's seven
  Creative Commons starter tracks; audio is self-hosted.
- Design/lint notes: `.hallmark/`, `.ui-craft/`.

## Licences

Site code MIT. Fonts: Figtree and Vazirmatn (SIL OFL, see `src/assets/fonts/`). Demo music:
Kai Engel, *The Run* (CC BY 3.0); Jason Shaw, *Audionautix: Acoustic* (CC BY 3.0 US) — bundled with
Muify's starter library.
