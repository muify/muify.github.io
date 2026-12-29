# Muify website (English, GitHub Pages)

Source for the English Muify landing page: **open-source apps only**, hosted on GitHub Pages at
<https://muify.github.io/>. It promotes Muify for Android and Linux and never mentions or links
to Cloud Archive, accounts or playback of cloud music.

The other two pieces of the web presence live in their own repositories:

- **Web player** (standalone, public) → [`muify/webplayer`](https://github.com/muify/webplayer),
  live at <https://muify.github.io/webplayer/>. The "Try the player" button and Player nav link
  here point to `/webplayer/`.
- **Persian site + account page** (private) → `muify/webpage`, deployed on the Muify server at
  <https://muify.45-135-242-168.nip.io/>.

## What is in here

| Path | Purpose |
| --- | --- |
| `src/content/en.mjs` | All copy: hero, statement, files, organize, Linux, download, FAQ, footer |
| `src/content/shared.mjs` | Links, release URLs, canonical site URLs |
| `src/templates/page.mjs` | Landing page markup and the inline SVG sprite |
| `src/styles/` | Hallmark-stamped CSS: brand tokens, base, site |
| `src/scripts/site.js` | Reveal, menu, copy command, FAQ answers, language preference |
| `src/assets/` | Self-hosted Figtree font (+ OFL), the μ brand icons, real app screenshots |
| `scripts/build.mjs` | Zero-dependency build → `out/local`, `out/pages` |
| `scripts/serve.mjs` | Static preview server |
| `tests/site.test.mjs` | Build invariants (open-source only, `/webplayer/` link, assets, stamp) |

## Build, test, preview

Requires Node 20+. There are no npm dependencies.

```bash
node scripts/build.mjs     # writes out/local and out/pages
node --test tests/site.test.mjs
node scripts/serve.mjs     # http://127.0.0.1:4173/
```

## Deploy

**GitHub Pages:** `main` is the source; Pages is served from the orphan `gh-pages` branch with
the contents of `out/pages/` at its root (no Actions workflow).

```bash
git push origin main
rm -rf /tmp/pages && mkdir -p /tmp/pages && cp -a out/pages/. /tmp/pages/
cd /tmp/pages && git init -q -b gh-pages && git add -A \
  && git commit -q -m "Deploy English site to GitHub Pages" \
  && git push -f git@github.com:muify/muify.github.io.git gh-pages
```

## Design notes

- Brand: the cursive **μ** mark on the Muify green tile; tokens live in `src/styles/tokens.css`
  (brand `#1ED760`, note-black, paper).
- Language choice (`muify-lang`) is kept in `localStorage` so it survives site updates.
- Design/lint notes: `.hallmark/`, `.ui-craft/`.

## Licences

Site code MIT. Font: Figtree (SIL OFL, see `src/assets/fonts/`). Demo music credits point at the
public web player repository: Kai Engel, *The Run* (CC BY 3.0); Jason Shaw,
*Audionautix: Acoustic* (CC BY 3.0 US).
